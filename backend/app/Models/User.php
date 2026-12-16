<?php

namespace App\Models;

// use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

class User extends Authenticatable
{
    /** @use HasFactory<\Database\Factories\UserFactory> */
    use HasApiTokens, HasFactory, Notifiable;

    // Single source of truth for who can manage what (used by Policies and /admin/me).
    public const ROLE_SECTIONS = [
        'super_admin' => ['news', 'projects', 'documents', 'council', 'contracts', 'gallery', 'pages', 'complaints', 'users', 'settings'],
        'admin' => ['news', 'projects', 'documents', 'council', 'contracts', 'gallery', 'pages', 'complaints'],
        'editor' => ['news', 'projects', 'documents'],
        'agent' => ['complaints'],
    ];

    public function sections(): array
    {
        return self::ROLE_SECTIONS[$this->role] ?? [];
    }

    public function canManage(string $section): bool
    {
        return $this->is_active && in_array($section, $this->sections(), true);
    }

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'name',
        'email',
        'password',
        'role',
        'is_active',
    ];

    public function hasRole(string ...$roles): bool
    {
        return in_array($this->role, $roles, true);
    }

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
            'is_active' => 'boolean',
        ];
    }
}
