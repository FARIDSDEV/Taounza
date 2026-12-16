<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Complaint extends Model
{
    protected $fillable = [
        'tracking_number',
        'full_name',
        'email',
        'phone',
        'subject',
        'type',
        'message',
        'attachment',
        'status',
        'assigned_to',
    ];

    public function assignee()
    {
        return $this->belongsTo(User::class, 'assigned_to');
    }

    public function replies()
    {
        return $this->hasMany(ComplaintReply::class);
    }

    // Unique TAOUNZA-XXXXXX tracking number, retried on collision.
    public static function generateTrackingNumber(): string
    {
        do {
            $number = 'TAOUNZA-' . random_int(100000, 999999);
        } while (self::where('tracking_number', $number)->exists());

        return $number;
    }
}
