<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class DocumentResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'title_ar' => $this->title_ar,
            'title_fr' => $this->title_fr,
            'description_ar' => $this->description_ar,
            'description_fr' => $this->description_fr,
            'category' => $this->category,
            'file_url' => $this->file ? asset('storage/' . $this->file) : null,
            'language' => $this->language,
            'published_at' => optional($this->published_at)->toDateString(),
        ];
    }
}
