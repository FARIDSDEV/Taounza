<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\DeliberationResource;
use App\Models\Deliberation;
use Illuminate\Http\Request;

class DeliberationController extends Controller
{
    // GET /api/deliberations
    public function index(Request $request)
    {
        return DeliberationResource::collection(
            Deliberation::query()->latest('deliberation_date')->paginate($request->integer('per_page', 15))
        );
    }
}
