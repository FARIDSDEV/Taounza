<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\ReplyComplaintRequest;
use App\Http\Requests\UpdateComplaintStatusRequest;
use App\Http\Resources\AdminComplaintResource;
use App\Models\Complaint;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

// Complaint handling for staff (Agent, Admin, Super Admin).
class ComplaintAdminController extends Controller
{
    public function index(Request $request)
    {
        $this->authorize('viewAny', Complaint::class);

        $query = Complaint::query()->latest();

        if ($request->filled('status')) {
            $query->where('status', $request->string('status'));
        }
        if ($request->filled('q')) {
            $term = '%' . $request->string('q') . '%';
            $query->where(fn ($w) => $w->where('tracking_number', 'like', $term)
                ->orWhere('subject', 'like', $term)
                ->orWhere('full_name', 'like', $term));
        }

        return AdminComplaintResource::collection($query->paginate($request->integer('per_page', 20)));
    }

    public function show(Complaint $complaint)
    {
        $this->authorize('view', $complaint);

        return new AdminComplaintResource($complaint->load('replies.user'));
    }

    // GET /api/admin/complaints/{complaint}/attachment — authenticated download of a private file.
    public function attachment(Complaint $complaint)
    {
        $this->authorize('view', $complaint);
        abort_unless($complaint->attachment && Storage::disk('local')->exists($complaint->attachment), 404);

        $ext = pathinfo($complaint->attachment, PATHINFO_EXTENSION);

        return Storage::disk('local')->download($complaint->attachment, $complaint->tracking_number . '.' . $ext, [
            'X-Content-Type-Options' => 'nosniff',
            'Content-Security-Policy' => "default-src 'none'; sandbox",
        ]);
    }

    public function updateStatus(UpdateComplaintStatusRequest $request, Complaint $complaint)
    {
        $complaint->update($request->validated());

        return new AdminComplaintResource($complaint);
    }

    public function reply(ReplyComplaintRequest $request, Complaint $complaint)
    {
        $complaint->replies()->create([
            'user_id' => $request->user()->id,
            'message' => $request->validated('message'),
        ]);

        return (new AdminComplaintResource($complaint->load('replies.user')))->response()->setStatusCode(201);
    }
}
