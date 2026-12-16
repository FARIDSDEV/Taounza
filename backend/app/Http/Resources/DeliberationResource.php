<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class DeliberationResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'reference' => $this->reference,
            'title_ar' => $this->title_ar,
            'title_fr' => $this->title_fr,
            'file' => $this->file ? asset('storage/' . $this->file) : null,
            'deliberation_date' => optional($this->deliberation_date)->toDateString(),
        ];
    }
}
