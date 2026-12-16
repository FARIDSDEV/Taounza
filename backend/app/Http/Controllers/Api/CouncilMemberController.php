<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreCouncilMemberRequest;
use App\Http\Resources\CouncilMemberResource;
use App\Models\CouncilMember;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class CouncilMemberController extends Controller
{
    public function index(Request $request)
    {
        $members = CouncilMember::query()
            ->with('committees')
            ->orderByDesc('is_president')
            ->orderBy('display_order')
            ->get();

        return CouncilMemberResource::collection($members);
    }

    public function show(CouncilMember $councilMember)
    {
        return new CouncilMemberResource($councilMember->load('committees'));
    }

    public function store(StoreCouncilMemberRequest $request)
    {
        $data = $request->validated();

        if ($request->hasFile('photo')) {
            $data['photo'] = \App\Support\Uploads::store($request->file('photo'), 'council');
        }

        return (new CouncilMemberResource(CouncilMember::create($data)))->response()->setStatusCode(201);
    }

    public function update(StoreCouncilMemberRequest $request, CouncilMember $councilMember)
    {
        $this->authorize('update', $councilMember);

        $data = $request->validated();

        if ($request->hasFile('photo')) {
            if ($councilMember->photo) {
                Storage::disk('public')->delete($councilMember->photo);
            }
            $data['photo'] = \App\Support\Uploads::store($request->file('photo'), 'council');
        }

        $councilMember->update($data);

        return new CouncilMemberResource($councilMember);
    }

    public function destroy(CouncilMember $councilMember)
    {
        $this->authorize('delete', $councilMember);

        if ($councilMember->photo) {
            Storage::disk('public')->delete($councilMember->photo);
        }
        $councilMember->delete();

        return response()->noContent();
    }
}
