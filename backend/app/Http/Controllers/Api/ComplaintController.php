<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreComplaintRequest;
use App\Http\Resources\ComplaintResource;
use App\Models\Complaint;

class ComplaintController extends Controller
{
    // POST /api/complaints — public; tracking number generated server-side.
    public function store(StoreComplaintRequest $request)
    {
        $data = collect($request->validated())->except('website')->all();

        if ($request->hasFile('attachment')) {
            $data['attachment'] = \App\Support\Uploads::store($request->file('attachment'), 'complaints', 'local');
        }
        $data['tracking_number'] = Complaint::generateTrackingNumber();
        $data['status'] = 'new';

        return (new ComplaintResource(Complaint::create($data)))->response()->setStatusCode(201);
    }

    // GET /api/complaints/track/{trackingNumber}
    public function track(string $trackingNumber)
    {
        $complaint = Complaint::query()
            ->with('replies')
            ->where('tracking_number', strtoupper($trackingNumber))
            ->firstOrFail();

        return new ComplaintResource($complaint);
    }
}
