<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\GalleryImage;
use Illuminate\Http\Request;

class GalleryController extends Controller
{
    // GET /api/gallery?limit=8 — latest photos across all albums.
    public function index(Request $request)
    {
        $limit = min(max($request->integer('limit', 8), 1), 50);

        $images = GalleryImage::query()->latest('id')->limit($limit)->get()->map(fn ($i) => [
            'id' => $i->id,
            'image' => asset('storage/' . $i->image),
            'caption_ar' => $i->caption_ar,
            'caption_fr' => $i->caption_fr,
        ]);

        return response()->json(['data' => $images]);
    }
}
