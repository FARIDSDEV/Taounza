<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CouncilMember extends Model
{
    protected $fillable = [
        'name_ar',
        'name_fr',
        'position_ar',
        'position_fr',
        'photo',
        'bio_ar',
        'bio_fr',
        'display_order',
        'is_president',
    ];

    protected function casts(): array
    {
        return [
            'is_president' => 'boolean',
        ];
    }

    public function committees()
    {
        return $this->belongsToMany(Committee::class, 'committee_members')
            ->withPivot(['role_ar', 'role_fr'])->withTimestamps();
    }
}
