<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Category;

class CategoryController extends Controller
{
    // GET /api/categories — public (news filter + dashboard news form).
    public function index()
    {
        return response()->json([
            'data' => Category::query()->orderBy('name_fr')->get(['id', 'name_ar', 'name_fr', 'slug']),
        ]);
    }
}
