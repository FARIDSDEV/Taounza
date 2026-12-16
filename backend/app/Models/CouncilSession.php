<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CouncilSession extends Model
{
    protected $table = 'council_sessions';

    protected $fillable = [
        'type_ar',
        'type_fr',
        'session_date',
        'agenda_items_count',
        'minutes_file',
    ];

    protected function casts(): array
    {
        return [
            'session_date' => 'date',
        ];
    }

    public function deliberations()
    {
        return $this->hasMany(Deliberation::class);
    }
}
