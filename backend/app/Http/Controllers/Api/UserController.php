<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreUserRequest;
use App\Http\Requests\UpdateUserRequest;
use App\Http\Resources\UserResource;
use App\Models\User;
use Illuminate\Http\Request;

// Super Admin only (route middleware role:super_admin + UserPolicy).
class UserController extends Controller
{
    public function index(Request $request)
    {
        $this->authorize('viewAny', User::class);

        return UserResource::collection(User::query()->orderBy('name')->paginate($request->integer('per_page', 20)));
    }

    public function store(StoreUserRequest $request)
    {
        $user = User::create($request->validated());

        return (new UserResource($user))->response()->setStatusCode(201);
    }

    public function update(UpdateUserRequest $request, User $user)
    {
        $data = $request->validated();

        if (empty($data['password'])) {
            unset($data['password']);
        }

        // Prevent locking yourself out (or removing the last Super Admin) by accident.
        if ($user->id === $request->user()->id) {
            unset($data['role'], $data['is_active']);
        }

        $user->update($data);

        // Role/status changed or password reset: invalidate existing sessions.
        if ($user->wasChanged(['role', 'is_active', 'password'])) {
            $user->tokens()->delete();
        }

        return new UserResource($user);
    }

    public function destroy(User $user)
    {
        $this->authorize('delete', $user);

        $user->tokens()->delete();
        $user->delete();

        return response()->noContent();
    }
}
