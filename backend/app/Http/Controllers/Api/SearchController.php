<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Deliberation;
use App\Models\Document;
use App\Models\News;
use App\Models\Project;
use App\Models\PublicContract;
use Illuminate\Http\Request;

// GET /api/search?q= — one flat, typed result list across the public content.
class SearchController extends Controller
{
    private const PER_TYPE = 8;

    public function __invoke(Request $request)
    {
        $q = trim((string) $request->query('q', ''));

        if (mb_strlen($q) < 2) {
            return response()->json(['data' => [], 'query' => $q]);
        }

        // Escape LIKE wildcards typed by the user.
        $term = '%' . addcslashes($q, '%_\\') . '%';
        $match = fn ($query, array $cols) => $query->where(function ($w) use ($cols, $term) {
            foreach ($cols as $c) {
                $w->orWhere($c, 'like', $term);
            }
        });

        $results = collect();

        $match(News::query()->published(), ['title_ar', 'title_fr', 'content_ar', 'content_fr'])
            ->latest('published_at')->limit(self::PER_TYPE)->get()
            ->each(fn ($n) => $results->push([
                'type' => 'news', 'id' => $n->id, 'slug' => $n->slug, 'title_ar' => $n->title_ar, 'title_fr' => $n->title_fr,
            ]));

        $match(Project::query(), ['name_ar', 'name_fr', 'description_ar', 'description_fr'])
            ->limit(self::PER_TYPE)->get()
            ->each(fn ($p) => $results->push([
                'type' => 'project', 'id' => $p->id, 'slug' => null, 'title_ar' => $p->name_ar, 'title_fr' => $p->name_fr,
            ]));

        $match(Document::query(), ['title_ar', 'title_fr', 'description_ar', 'description_fr'])
            ->limit(self::PER_TYPE)->get()
            ->each(fn ($d) => $results->push([
                'type' => 'document', 'id' => $d->id, 'slug' => null, 'title_ar' => $d->title_ar, 'title_fr' => $d->title_fr,
                'file_url' => asset('storage/' . $d->file),
            ]));

        $match(PublicContract::query(), ['reference', 'title_ar', 'title_fr', 'description'])
            ->limit(self::PER_TYPE)->get()
            ->each(fn ($c) => $results->push([
                'type' => 'contract', 'id' => $c->id, 'slug' => null, 'title_ar' => $c->title_ar, 'title_fr' => $c->title_fr,
            ]));

        $match(Deliberation::query(), ['reference', 'title_ar', 'title_fr'])
            ->limit(self::PER_TYPE)->get()
            ->each(fn ($d) => $results->push([
                'type' => 'deliberation', 'id' => $d->id, 'slug' => null, 'title_ar' => $d->title_ar, 'title_fr' => $d->title_fr,
            ]));

        return response()->json(['data' => $results->values(), 'query' => $q]);
    }
}
