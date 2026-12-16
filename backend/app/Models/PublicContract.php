<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PublicContract extends Model
{
    protected $table = 'public_contracts';

    protected $fillable = [
        'reference',
        'title_ar',
        'title_fr',
        'description',
        'budget',
        'publication_date',
        'deadline',
        'status',
        'document',
    ];

    protected function casts(): array
    {
        return [
            'budget' => 'decimal:2',
            'publication_date' => 'date',
            'deadline' => 'date',
        ];
    }
}
