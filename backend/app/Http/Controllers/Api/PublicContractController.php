<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\PublicContractResource;
use App\Models\PublicContract;
use Illuminate\Http\Request;

class PublicContractController extends Controller
{
    // GET /api/contracts — optional ?status=open|closed|awarded
    public function index(Request $request)
    {
        $query = PublicContract::query()->latest('publication_date');

        if ($request->filled('status')) {
            $query->where('status', $request->string('status'));
        }

        return PublicContractResource::collection($query->paginate($request->integer('per_page', 15)));
    }
}
