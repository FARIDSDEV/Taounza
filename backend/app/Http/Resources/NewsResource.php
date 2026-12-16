<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Support\Str;

class NewsResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'title_ar' => $this->title_ar,
            'title_fr' => $this->title_fr,
            'slug' => $this->slug,
            // Short plain-text teaser for cards/lists.
            'excerpt_ar' => Str::limit(trim(strip_tags((string) $this->content_ar)), 160),
            'excerpt_fr' => Str::limit(trim(strip_tags((string) $this->content_fr)), 160),
            // Full content only on single-article endpoints (public /news/{slug}, admin /news/{news}).
            'content_ar' => $this->when($request->route('slug') !== null || $request->route('news') !== null, $this->content_ar),
            'content_fr' => $this->when($request->route('slug') !== null || $request->route('news') !== null, $this->content_fr),
            'image' => $this->image ? asset('storage/' . $this->image) : null,
            'category' => $this->whenLoaded('category', fn () => $this->category ? [
                'id' => $this->category->id, 'name_ar' => $this->category->name_ar, 'name_fr' => $this->category->name_fr,
            ] : null),
            'published_at' => optional($this->published_at)->toDateString(),
            'status' => $this->status,
            'featured' => $this->featured,
        ];
    }
}
