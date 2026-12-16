<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class PublicContractResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'reference' => $this->reference,
            'title_ar' => $this->title_ar,
            'title_fr' => $this->title_fr,
            'description' => $this->description,
            'budget' => $this->budget,
            'publication_date' => optional($this->publication_date)->toDateString(),
            'deadline' => optional($this->deadline)->toDateString(),
            'status' => $this->status,
            'document' => $this->document ? asset('storage/' . $this->document) : null,
        ];
    }
}
