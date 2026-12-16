<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ComplaintResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'tracking_number' => $this->tracking_number,
            'subject' => $this->subject,
            'type' => $this->type,
            'status' => $this->status,
            'created_at' => $this->created_at->toDateString(),
            'replies' => ComplaintReplyResource::collection($this->whenLoaded('replies')),
        ];
    }
}
