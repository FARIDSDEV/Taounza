<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Deliberation extends Model
{
    protected $fillable = [
        'council_session_id',
        'reference',
        'title_ar',
        'title_fr',
        'file',
        'deliberation_date',
    ];

    protected function casts(): array
    {
        return [
            'deliberation_date' => 'date',
        ];
    }

    public function session()
    {
        return $this->belongsTo(CouncilSession::class, 'council_session_id');
    }
}
