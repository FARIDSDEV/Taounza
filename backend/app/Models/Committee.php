<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Committee extends Model
{
    protected $fillable = [
        'name_ar',
        'name_fr',
        'description_ar',
        'description_fr',
    ];

    public function members()
    {
        return $this->belongsToMany(CouncilMember::class, 'committee_members')
            ->withPivot(['role_ar', 'role_fr'])->withTimestamps();
    }
}
