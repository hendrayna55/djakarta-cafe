<?php

namespace App\Models;

use App\Models\Concerns\Trackable;
use App\Notifications\BrandedPasswordReset;
// use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;

class User extends Authenticatable
{
    /** @use HasFactory<\Database\Factories\UserFactory> */
    use HasFactory, Notifiable, Trackable;

    public const ROLE_SUPERADMIN = 1;

    public const ROLE_ADMIN = 2;

    public const ROLE_STAFF = 3;

    public const ROLE_MEMBER = 4;

    /** Password awal akun yang dibuat lewat portal. */
    public const DEFAULT_PASSWORD = 'djakartacafe';

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'first_name',
        'last_name',
        'username',
        'email',
        'password',
        'name',
    ];

    protected $appends = ['name'];

    /**
     * The attributes that should be hidden for serialization.
     *
     * @var list<string>
     */
    protected $hidden = [
        'password',
        'remember_token',
    ];

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
        ];
    }

    public function getNameAttribute(): string
    {
        return trim($this->first_name.' '.($this->last_name ?? ''));
    }

    public function setNameAttribute(string $name): void
    {
        $parts = preg_split('/\s+/', trim($name), 2) ?: [];

        $this->attributes['first_name'] = $parts[0] ?? '';
        $this->attributes['last_name'] = $parts[1] ?? null;
    }

    /** Akun yang daftar lewat Google belum punya password. */
    public function hasPassword(): bool
    {
        return filled($this->password);
    }

    /** Role dengan angka lebih kecil selalu mendapat akses role di bawahnya. */
    public function hasAccess(int $role): bool
    {
        return (int) $this->role >= self::ROLE_SUPERADMIN && (int) $this->role <= $role;
    }

    /**
     * Role yang boleh dikelola: hanya yang berada di bawah role sendiri,
     * sehingga akun superadmin tidak bisa dikelola siapa pun.
     *
     * @return list<int>
     */
    public function manageableRoles(): array
    {
        $role = (int) $this->role;

        if ($role < self::ROLE_SUPERADMIN) {
            return [];
        }

        return array_values(array_filter(
            [self::ROLE_ADMIN, self::ROLE_STAFF, self::ROLE_MEMBER],
            fn (int $target) => $target > $role,
        ));
    }

    public function socialites(): HasMany
    {
        return $this->hasMany(Socialite::class);
    }

    public function sendPasswordResetNotification($token): void
    {
        $this->notify(new BrandedPasswordReset($token));
    }
}
