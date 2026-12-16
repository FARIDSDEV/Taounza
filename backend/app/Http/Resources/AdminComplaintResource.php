<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

// Full complaint (including citizen contact details) — staff only, never public.
class AdminComplaintResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'tracking_number' => $this->tracking_number,
            'full_name' => $this->full_name,
            'email' => $this->email,
            'phone' => $this->phone,
            'subject' => $this->subject,
            'type' => $this->type,
            'message' => $this->message,
            // Attachments are private (not under /storage): fetched through GET /admin/complaints/{id}/attachment.
            'has_attachment' => (bool) $this->attachment,
            'status' => $this->status,
            'assigned_to' => $this->assigned_to,
            'created_at' => $this->created_at->toDateTimeString(),
            'replies' => $this->whenLoaded('replies', fn () => $this->replies->map(fn ($r) => [
                'id' => $r->id,
                'message' => $r->message,
                'user' => $r->user?->name,
                'created_at' => $r->created_at->toDateTimeString(),
            ])),
        ];
    }
}
