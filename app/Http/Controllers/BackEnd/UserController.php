<?php

namespace App\Http\Controllers\BackEnd;

use App\Models\User;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Rules\Password;

/**
 * Dasar CRUD pengguna. Setiap menu hanya menyentuh akun dengan $role miliknya,
 * dan hak akses menunya diatur lewat middleware di routes/web.php.
 */
abstract class UserController extends ResourceController
{
    protected int $role;

    protected string $label;

    protected string $description;

    /** Akun terhapus yang akan diaktifkan lagi oleh permintaan tambah akun. */
    private ?User $deletedAccount = null;

    public function store(Request $request): RedirectResponse
    {
        $email = $request->input('email');

        // Hanya akun dengan role yang boleh dikelola, agar akun di atasnya tidak bisa diambil alih
        $this->deletedAccount = is_string($email)
            ? User::onlyTrashed()
                ->where('email', $email)
                ->whereIn('role', $request->user()->manageableRoles())
                ->first()
            : null;

        return parent::store($request);
    }

    protected function resource(?int $id = null): array
    {
        $unique = Rule::unique(User::class)->ignore($id ?? $this->deletedAccount?->id);

        return [
            'model' => User::class,
            'title' => "Data {$this->label}",
            'singular' => $this->label,
            'description' => $this->description.' Password awal akun baru: '.User::DEFAULT_PASSWORD,
            'order' => ['first_name', 'asc'],
            'fields' => [
                $this->text('first_name', 'Nama depan', column: true),
                $this->field('last_name', 'Nama belakang', 'text', ['nullable', 'string', 'max:255'], [
                    'column' => true,
                ]),
                // Login mengubah input menjadi huruf kecil, jadi disimpan huruf kecil juga
                $this->text('username', 'Username', ['lowercase', 'alpha_dash:ascii', $unique], column: true),
                $this->field('email', 'Email', 'email', ['required', 'string', 'lowercase', 'email', 'max:255', $unique], [
                    'column' => true,
                    'help' => 'Saat menambah akun, email milik akun yang pernah dihapus akan mengaktifkannya kembali.',
                ]),
                // Password tidak diisi saat membuat akun, hanya bisa diganti saat mengubah
                $this->field('password', 'Password', 'password', $id ? ['nullable', 'confirmed', Password::defaults()] : ['exclude'], [
                    'editOnly' => true,
                    'help' => 'Kosongkan jika password tidak diganti.',
                ]),
                $this->field('password_confirmation', 'Ulangi password', 'password', $id ? ['nullable', 'string'] : ['exclude'], [
                    'editOnly' => true,
                ]),
            ],
        ];
    }

    protected function query(array $resource): Builder
    {
        return User::query()->where('role', $this->role);
    }

    protected function newRecord(array $resource): Model
    {
        // Akun buatan pengelola dianggap sudah terverifikasi
        return ($this->deletedAccount ?? new User)->forceFill([
            'role' => $this->role,
            'email_verified_at' => now(),
            'password' => User::DEFAULT_PASSWORD,
        ]);
    }

    protected function prepare(array $data): array
    {
        unset($data['password_confirmation']);

        if (blank($data['password'] ?? null)) {
            unset($data['password']);
        }

        return $data;
    }

    protected function afterSave(Model $record, array $validated): void
    {
        if ($record->trashed()) {
            $record->restore();
        }

        // Password yang diganti pengelola membatalkan login "ingat saya" yang lama
        if (! $record->wasRecentlyCreated && $record->wasChanged('password')) {
            $record->forceFill(['remember_token' => Str::random(60)])->saveQuietly();
        }
    }

    protected function toRow(Model $record): array
    {
        return $record->only(['id', 'name', 'first_name', 'last_name', 'username', 'email']);
    }
}
