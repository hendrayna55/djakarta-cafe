<?php

namespace App\Http\Controllers\BackEnd;

use App\Http\Controllers\Controller;
use App\Support\Uploads;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

/**
 * Dasar CRUD menu konten. Setiap menu punya controller sendiri
 * yang cukup mengisi $key dan definisi field di resource().
 */
abstract class ResourceController extends Controller
{
    /** Nama route dan folder upload, contoh: "products". */
    protected string $key;

    abstract protected function resource(?int $id = null): array;

    public function index(): Response
    {
        $resource = $this->resource();
        [$column, $direction] = $resource['order'] ?? ['sort_order', 'asc'];

        $records = $this->query($resource)
            ->with($resource['with'] ?? [])
            ->orderBy($column, $direction)
            ->orderBy('id')
            ->get()
            ->map(fn (Model $record) => $this->toRow($record));

        return Inertia::render('Portal/Resource', [
            'resourceKey' => $this->key,
            'title' => $resource['title'],
            'singular' => $resource['singular'],
            'description' => $resource['description'],
            // Aturan validasi hanya dipakai di server
            'fields' => array_map(
                fn (array $field) => array_diff_key($field, ['rules' => null]),
                $resource['fields'],
            ),
            'records' => $records,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $resource = $this->resource();

        $this->save($request, $resource, $this->newRecord($resource));

        return back();
    }

    public function update(Request $request, int $id): RedirectResponse
    {
        $resource = $this->resource($id);

        $this->save($request, $resource, $this->query($resource)->findOrFail($id));

        return back();
    }

    public function destroy(int $id): RedirectResponse
    {
        // Soft delete: data terkait dan file gambarnya tetap disimpan
        $this->query($this->resource())->findOrFail($id)->delete();

        return back();
    }

    /** Data yang boleh ditampilkan, diubah, dan dihapus oleh menu ini. */
    protected function query(array $resource): Builder
    {
        return $resource['model']::query();
    }

    protected function newRecord(array $resource): Model
    {
        return new $resource['model'];
    }

    protected function toRow(Model $record): array
    {
        return [...$record->toArray(), 'image_url' => Uploads::url($record->image)];
    }

    protected function rules(array $resource, Model $record): array
    {
        $rules = [];

        foreach ($resource['fields'] as $field) {
            $rules[$field['name']] = $field['rules'];

            if (($field['requiredOnCreate'] ?? false) && ! $record->exists) {
                $rules[$field['name']] = ['required', ...Uploads::RULES];
            }
        }

        return $rules;
    }

    /** Dipanggil sebelum data disimpan. */
    protected function prepare(array $data): array
    {
        return $data;
    }

    /** Dipanggil setelah data tersimpan, masih di dalam transaksi. */
    protected function afterSave(Model $record, array $validated): void {}

    private function save(Request $request, array $resource, Model $record): void
    {
        $validated = $request->validate($this->rules($resource, $record));
        $data = $this->prepare($validated);
        unset($data['variants'], $data['image']);

        if ($request->hasFile('image')) {
            $data['image'] = Uploads::store($request->file('image'), $this->key);
        }

        DB::transaction(function () use ($record, $data, $validated) {
            $record->fill($data)->save();
            $this->afterSave($record, $validated);
        });
    }

    protected function field(string $name, string $label, string $type, array $rules, array $extra = []): array
    {
        return ['name' => $name, 'label' => $label, 'type' => $type, 'rules' => $rules, ...$extra];
    }

    protected function text(string $name, string $label, array $rules = [], bool $column = false): array
    {
        return $this->field($name, $label, 'text', ['required', 'string', 'max:255', ...$rules], [
            'column' => $column,
        ]);
    }

    protected function textarea(
        string $name,
        string $label,
        bool $required = false,
        bool $column = false,
        int $rows = 3,
        int $max = 2000,
    ): array {
        return $this->field($name, $label, 'textarea', [$required ? 'required' : 'nullable', 'string', "max:$max"], [
            'column' => $column,
            'rows' => $rows,
        ]);
    }

    protected function image(bool $required = false): array
    {
        return $this->field('image', 'Gambar', 'image', ['nullable', ...Uploads::RULES], [
            'column' => true,
            'requiredOnCreate' => $required,
            'help' => 'JPG, PNG, atau WebP. Maksimal 2 MB.',
        ]);
    }

    protected function sortOrder(): array
    {
        return $this->field('sort_order', 'Urutan tampil', 'number', ['required', 'integer', 'min:0'], [
            'default' => 0,
        ]);
    }

    protected function activeToggle(string $label = 'Aktif'): array
    {
        return $this->field('is_active', $label, 'checkbox', ['boolean'], [
            'default' => true,
            'column' => true,
        ]);
    }
}
