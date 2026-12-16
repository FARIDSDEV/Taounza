<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreNewsRequest;
use App\Http\Requests\UpdateNewsRequest;
use App\Http\Resources\NewsResource;
use App\Models\News;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class NewsController extends Controller
{
    // GET /api/news — published only, paginated.
    public function index(Request $request)
    {
        $query = News::query()->published()->with('category')->latest('published_at');

        if ($request->filled('category')) {
            $query->whereHas('category', fn ($q) => $q->where('slug', $request->string('category')));
        }
        if ($request->filled('featured')) {
            $query->where('featured', $request->boolean('featured'));
        }

        return NewsResource::collection($query->paginate($request->integer('per_page', 9)));
    }

    // GET /api/news/{slug}
    public function show(string $slug)
    {
        $news = News::query()->published()->with('category')->where('slug', $slug)->firstOrFail();

        return new NewsResource($news);
    }

    // GET /api/admin/news — every status (drafts included), for the dashboard.
    public function adminIndex(Request $request)
    {
        $this->authorize('viewAny', News::class);

        $query = News::query()->with('category')->latest('created_at');

        if ($request->filled('status')) {
            $query->where('status', $request->string('status'));
        }

        return NewsResource::collection($query->paginate($request->integer('per_page', 15)));
    }

    // GET /api/admin/news/{news} — by id, any status.
    public function adminShow(News $news)
    {
        $this->authorize('view', $news);

        return new NewsResource($news->load('category'));
    }

    public function store(StoreNewsRequest $request)
    {
        $data = $request->validated();

        if ($request->hasFile('image')) {
            $data['image'] = \App\Support\Uploads::store($request->file('image'), 'news');
        }
        $data['author_id'] = $request->user()->id;

        return (new NewsResource(News::create($data)))->response()->setStatusCode(201);
    }

    public function update(UpdateNewsRequest $request, News $news)
    {
        $data = $request->validated();

        if ($request->hasFile('image')) {
            if ($news->image) {
                Storage::disk('public')->delete($news->image);
            }
            $data['image'] = \App\Support\Uploads::store($request->file('image'), 'news');
        }
        $news->update($data);

        return new NewsResource($news);
    }

    public function destroy(News $news)
    {
        $this->authorize('delete', $news);

        if ($news->image) {
            Storage::disk('public')->delete($news->image);
        }
        $news->delete();

        return response()->noContent();
    }
}
