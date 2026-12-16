<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class CouncilMemberResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'name_ar' => $this->name_ar,
            'name_fr' => $this->name_fr,
            'position_ar' => $this->position_ar,
            'position_fr' => $this->position_fr,
            'photo' => $this->photo ? asset('storage/' . $this->photo) : null,
            'bio_ar' => $this->bio_ar,
            'bio_fr' => $this->bio_fr,
            'is_president' => $this->is_president,
            'display_order' => $this->display_order,
            'committees' => CommitteeResource::collection($this->whenLoaded('committees')),
        ];
    }
}
