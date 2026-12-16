<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreDocumentRequest;
use App\Http\Resources\DocumentResource;
use App\Models\Document;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class DocumentController extends Controller
{
    // GET /api/documents — filter by ?category= and ?q=
    public function index(Request $request)
    {
        $query = Document::query()->latest('published_at');

        if ($request->filled('category')) {
            $query->where('category', $request->string('category'));
        }
        if ($request->filled('q')) {
            $term = '%' . $request->string('q') . '%';
            $query->where(fn ($w) => $w->where('title_ar', 'like', $term)->orWhere('title_fr', 'like', $term));
        }

        return DocumentResource::collection($query->paginate($request->integer('per_page', 12)));
    }

    public function store(StoreDocumentRequest $request)
    {
        $data = $request->validated();
        $data['file'] = \App\Support\Uploads::store($request->file('file'), 'documents');
        $data['author_id'] = $request->user()->id;

        return (new DocumentResource(Document::create($data)))->response()->setStatusCode(201);
    }

    public function destroy(Document $document)
    {
        $this->authorize('delete', $document);

        Storage::disk('public')->delete($document->file);
        $document->delete();

        return response()->noContent();
    }
}
