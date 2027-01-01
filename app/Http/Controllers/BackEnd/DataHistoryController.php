<?php

namespace App\Http\Controllers\BackEnd;

use App\Http\Controllers\Controller;
use App\Models\DataHistory;
use App\Models\Socialite;
use App\Models\User;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class DataHistoryController extends Controller
{
    private const TABLE_LABELS = [
        'users' => 'Pengguna',
        'socialites' => 'Akun sosial',
        'product_categories' => 'Kategori FnB',
        'products' => 'Menu FnB',
        'product_variants' => 'Varian menu',
        'post_categories' => 'Kategori blog',
        'posts' => 'Artikel',
        'gallery_items' => 'Galeri',
        'team_members' => 'Tim',
        'testimonials' => 'Testimoni',
        'history_events' => 'Sejarah',
        'th_orders' => 'Pesanan',
        'td_orders' => 'Item pesanan',
        'product_ratings' => 'Penilaian menu',
        'sh_variabel' => 'Variabel',
        'sh_menu' => 'Menu sistem',
    ];

    private const ACTION_LABELS = [
        'created' => 'Dibuat',
        'updated' => 'Diubah',
        'deleted' => 'Dihapus',
        'restored' => 'Dipulihkan',
    ];

    public function index(Request $request): Response
    {
        $filters = $request->validate([
            'table' => ['nullable', 'string', 'max:64'],
            'action' => ['nullable', 'in:created,updated,deleted,restored'],
            'record_id' => ['nullable', 'integer'],
        ]);

        $histories = DataHistory::with('creator')
            ->tap(fn (Builder $query) => $this->hideRestrictedAccounts($query, $request->user()))
            ->when($filters['table'] ?? null, fn ($query, $table) => $query->where('table_name', $table))
            ->when($filters['action'] ?? null, fn ($query, $action) => $query->where('action', $action))
            ->when($filters['record_id'] ?? null, fn ($query, $id) => $query->where('record_id', $id))
            ->latest('id')
            ->paginate(20)
            ->withQueryString()
            ->through(fn (DataHistory $history) => [
                'id' => $history->id,
                'table' => $history->table_name,
                'tableLabel' => self::TABLE_LABELS[$history->table_name] ?? $history->table_name,
                'recordId' => $history->record_id,
                'action' => $history->action,
                'actionLabel' => self::ACTION_LABELS[$history->action] ?? $history->action,
                'changes' => $this->changes($history),
                'user' => $history->creator?->name ?? 'Tamu / sistem',
                'ip' => $history->ip_address,
                'date' => $history->created_at->toIso8601String(),
            ]);

        return Inertia::render('Portal/History', [
            'histories' => $histories,
            'filters' => $filters,
            'tables' => self::TABLE_LABELS,
            'actions' => self::ACTION_LABELS,
        ]);
    }

    /**
     * Selain superadmin, riwayat akun hanya terlihat untuk akun sendiri
     * dan akun dengan role yang boleh dikelola.
     */
    private function hideRestrictedAccounts(Builder $query, User $viewer): void
    {
        if ((int) $viewer->role === User::ROLE_SUPERADMIN) {
            return;
        }

        $userIds = User::withTrashed()
            ->select('id')
            ->where(fn (Builder $users) => $users
                ->whereIn('role', $viewer->manageableRoles())
                ->orWhere('id', $viewer->id));

        $socialiteIds = Socialite::withTrashed()->select('id')->whereIn('user_id', $userIds);

        $query->where(fn (Builder $histories) => $histories
            ->whereNotIn('table_name', ['users', 'socialites'])
            ->orWhere(fn (Builder $users) => $users->where('table_name', 'users')->whereIn('record_id', $userIds))
            ->orWhere(fn (Builder $social) => $social->where('table_name', 'socialites')->whereIn('record_id', $socialiteIds)));
    }

    /** Daftar kolom yang berubah beserta nilai lama dan barunya. */
    private function changes(DataHistory $history): array
    {
        $old = $history->old_values ?? [];
        $new = $history->new_values ?? [];
        $columns = array_keys($old + $new);

        return array_values(array_map(
            fn (string $column) => [
                'field' => $column,
                'old' => $old[$column] ?? null,
                'new' => $new[$column] ?? null,
            ],
            array_diff($columns, ['id']),
        ));
    }
}
