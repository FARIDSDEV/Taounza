<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\Request;
use Illuminate\Support\Arr;
use Illuminate\Support\Facades\Storage;

/*
 * Shared CRUD for the simple dashboard sections. A subclass only declares:
 *   $model, $section (role matrix key, see User::ROLE_SECTIONS), $files (field => storage folder),
 *   $extra (validated keys that are not columns), $with, ordering, and rules().
 * - Every admin action checks the user's role for the section (403 otherwise).
 * - publicIndex() is the read-only public listing of the same data (no auth).
 * - Uploaded files are validated by the subclass rules (mimes + max size) and stored on the public disk;
 *   replaced/deleted records also delete their old files.
 */
abstract class CrudController extends Controller
{
    protected string $model;
    protected string $section;
    protected array $files = [];
    protected array $extra = [];
    protected array $with = [];
    protected string $orderBy = 'id';
    protected string $orderDir = 'desc';

    abstract protected function rules(?int $id = null): array;

    protected function saved(Model $model, Request $request): void
    {
    }

    protected function guard(Request $request): void
    {
        abort_unless($request->user()?->canManage($this->section), 403, 'Forbidden.');
    }

    protected function query()
    {
        return ($this->model)::query()->with($this->with)->orderBy($this->orderBy, $this->orderDir);
    }

    protected function present(Model $model): array
    {
        $data = $model->toArray();

        // Dates as plain Y-m-d (what <input type="date"> and the public pages expect).
        foreach (array_keys($model->getAttributes()) as $key) {
            $value = $model->getAttribute($key);
            if ($value instanceof \DateTimeInterface && ! in_array($key, ['created_at', 'updated_at'], true)) {
                $data[$key] = $value->format('Y-m-d');
            }
        }

        foreach (array_keys($this->files) as $field) {
            $data[$field . '_url'] = $model->{$field} ? asset('storage/' . $model->{$field}) : null;
        }

        return $data;
    }

    private function storeFiles(array $data, Request $request, ?Model $old = null): array
    {
        foreach ($this->files as $field => $folder) {
            if ($request->hasFile($field)) {
                if ($old && $old->{$field}) {
                    Storage::disk('public')->delete($old->{$field});
                }
                $data[$field] = \App\Support\Uploads::store($request->file($field), $folder);
            }
        }

        return $data;
    }

    private function columns(array $validated): array
    {
        return Arr::except($validated, array_merge(array_keys($this->files), $this->extra));
    }

    // GET /api/<resource> — public, read-only.
    public function publicIndex()
    {
        return response()->json([
            'data' => $this->query()->limit(300)->get()->map(fn ($m) => $this->present($m))->values(),
        ]);
    }

    // GET /api/admin/<resource>
    public function index(Request $request)
    {
        $this->guard($request);
        $page = $this->query()->paginate(min($request->integer('per_page', 20), 100));

        return response()->json([
            'data' => $page->getCollection()->map(fn ($m) => $this->present($m))->values(),
            'meta' => ['current_page' => $page->currentPage(), 'last_page' => $page->lastPage(), 'total' => $page->total()],
        ]);
    }

    public function show(Request $request, int $id)
    {
        $this->guard($request);

        return response()->json(['data' => $this->present(($this->model)::with($this->with)->findOrFail($id))]);
    }

    public function store(Request $request)
    {
        $this->guard($request);
        $validated = $request->validate($this->rules());

        $model = ($this->model)::create($this->storeFiles($this->columns($validated), $request));
        $this->saved($model, $request);

        return response()->json(['data' => $this->present($model->fresh($this->with))], 201);
    }

    public function update(Request $request, int $id)
    {
        $this->guard($request);
        $model = ($this->model)::findOrFail($id);
        $validated = $request->validate($this->rules($id));

        $model->update($this->storeFiles($this->columns($validated), $request, $model));
        $this->saved($model, $request);

        return response()->json(['data' => $this->present($model->fresh($this->with))]);
    }

    public function destroy(Request $request, int $id)
    {
        $this->guard($request);
        $model = ($this->model)::findOrFail($id);

        foreach (array_keys($this->files) as $field) {
            if ($model->{$field}) {
                Storage::disk('public')->delete($model->{$field});
            }
        }
        $model->delete();

        return response()->noContent();
    }
}
