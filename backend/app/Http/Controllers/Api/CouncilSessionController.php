<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\CouncilSessionResource;
use App\Models\CouncilSession;

class CouncilSessionController extends Controller
{
    // GET /api/sessions
    public function index()
    {
        return CouncilSessionResource::collection(CouncilSession::query()->latest('session_date')->get());
    }
}
