<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class CouncilSessionResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'type_ar' => $this->type_ar,
            'type_fr' => $this->type_fr,
            'session_date' => optional($this->session_date)->toDateString(),
            'agenda_items_count' => $this->agenda_items_count,
            'minutes_file' => $this->minutes_file ? asset('storage/' . $this->minutes_file) : null,
        ];
    }
}
