<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\LoginRequest;
use App\Http\Resources\UserResource;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;

class AuthController extends Controller
{
    // Valid bcrypt hash compared against when the email is unknown, so response
    // time does not reveal whether an account exists.
    private const DUMMY_HASH = '$2y$12$9aMOwFVf.7D62zTogMia9uCRs5eAxsYlvvjxcvfmam5uyVYXZJLeW';

    // POST /api/admin/login  (throttled: 5/min — see routes/api.php)
    public function login(LoginRequest $request)
    {
        $user = User::where('email', $request->validated('email'))->first();

        $passwordOk = Hash::check($request->validated('password'), $user?->password ?? self::DUMMY_HASH);

        if (! $user || ! $passwordOk || ! $user->is_active) {
            // Same message for every failure: unknown email, wrong password, disabled account.
            throw ValidationException::withMessages([
                'email' => ['Identifiants invalides.'],
            ]);
        }

        $user->tokens()->where('name', 'admin-spa')->delete();
        $token = $user->createToken('admin-spa', ['*'], now()->addMinutes((int) config('sanctum.expiration')));

        return response()->json([
            'token' => $token->plainTextToken,
            'user' => new UserResource($user),
        ]);
    }

    // GET /api/admin/me
    public function me(Request $request)
    {
        return new UserResource($request->user());
    }

    // POST /api/admin/logout — revokes only the current token.
    public function logout(Request $request)
    {
        $request->user()->currentAccessToken()->delete();

        return response()->noContent();
    }
}
