<?php

use App\Http\Controllers\SeoController;
use App\Http\Controllers\SpaController;
use Illuminate\Support\Facades\Route;

Route::get('/robots.txt', [SeoController::class, 'robots']);
Route::get('/sitemap.xml', [SeoController::class, 'sitemap']);

// Everything else is the React app. /api/* and /storage/* never reach this route.
Route::get('/{any?}', SpaController::class)->where('any', '^(?!api(/|$)|storage/).*$');
