<?php

use App\Http\Controllers\Api\Admin\CommitteeAdminController;
use App\Http\Controllers\Api\Admin\DeliberationAdminController;
use App\Http\Controllers\Api\Admin\DouarAdminController;
use App\Http\Controllers\Api\Admin\GalleryAlbumAdminController;
use App\Http\Controllers\Api\Admin\GalleryImageAdminController;
use App\Http\Controllers\Api\Admin\InstitutionAdminController;
use App\Http\Controllers\Api\Admin\PageAdminController;
use App\Http\Controllers\Api\Admin\PublicContractAdminController;
use App\Http\Controllers\Api\Admin\SessionAdminController;
use App\Http\Controllers\Api\Admin\SettingController;
use App\Http\Controllers\Api\Admin\VideoAdminController;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\CategoryController;
use App\Http\Controllers\Api\ComplaintAdminController;
use App\Http\Controllers\Api\ComplaintController;
use App\Http\Controllers\Api\CouncilMemberController;
use App\Http\Controllers\Api\CouncilSessionController;
use App\Http\Controllers\Api\DeliberationController;
use App\Http\Controllers\Api\DocumentController;
use App\Http\Controllers\Api\GalleryController;
use App\Http\Controllers\Api\NewsController;
use App\Http\Controllers\Api\ProjectController;
use App\Http\Controllers\Api\SearchController;
use App\Http\Controllers\Api\StatsController;
use App\Http\Controllers\Api\PublicContractController;
use App\Http\Controllers\Api\UserController;
use Illuminate\Support\Facades\Route;

// ----------------------------- Public API -----------------------------
Route::get('/categories', [CategoryController::class, 'index']);
Route::get('/news', [NewsController::class, 'index']);
Route::get('/news/{slug}', [NewsController::class, 'show']);

Route::get('/projects', [ProjectController::class, 'index']);
Route::get('/projects/{project}', [ProjectController::class, 'show']);

Route::get('/documents', [DocumentController::class, 'index']);

Route::get('/council-members', [CouncilMemberController::class, 'index']);
Route::get('/council-members/{councilMember}', [CouncilMemberController::class, 'show']);

Route::get('/sessions', [CouncilSessionController::class, 'index']);
Route::get('/deliberations', [DeliberationController::class, 'index']);
Route::get('/contracts', [PublicContractController::class, 'index']);
Route::get('/gallery', [GalleryController::class, 'index']);
Route::get('/gallery/albums', [GalleryAlbumAdminController::class, 'publicAlbums']);
Route::get('/videos', [VideoAdminController::class, 'publicIndex']);
Route::get('/committees', [CommitteeAdminController::class, 'publicIndex']);
Route::get('/douars', [DouarAdminController::class, 'publicIndex']);
Route::get('/institutions', [InstitutionAdminController::class, 'publicIndex']);
Route::get('/pages/{slug}', [PageAdminController::class, 'showPublic']);
Route::get('/settings', [SettingController::class, 'publicIndex']);
Route::get('/search', SearchController::class)->middleware('throttle:30,1');

// Rate-limited: citizens submitting forms / probing tracking numbers.
Route::middleware('throttle:10,1')->group(function () {
    Route::post('/complaints', [ComplaintController::class, 'store']);
    Route::get('/complaints/track/{trackingNumber}', [ComplaintController::class, 'track']);
});

// ----------------------------- Admin API ------------------------------
// Login is public but strictly throttled (brute-force protection).
Route::post('/admin/login', [AuthController::class, 'login'])->middleware('throttle:5,1');

// Everything below requires a valid Sanctum token + an active account.
// Fine-grained permissions (per role) are enforced by Policies — see app/Policies.
Route::prefix('admin')->name('admin.')->middleware(['auth:sanctum', 'active', 'throttle:120,1'])->group(function () {
    Route::get('/me', [AuthController::class, 'me']);
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/stats', StatsController::class);

    // Content — Editor, Admin, Super Admin
    Route::get('/news', [NewsController::class, 'adminIndex']);
    Route::get('/news/{news}', [NewsController::class, 'adminShow']);
    Route::post('/news', [NewsController::class, 'store']);
    Route::put('/news/{news}', [NewsController::class, 'update']);
    Route::delete('/news/{news}', [NewsController::class, 'destroy']);

    Route::post('/projects', [ProjectController::class, 'store']);
    Route::put('/projects/{project}', [ProjectController::class, 'update']);
    Route::delete('/projects/{project}', [ProjectController::class, 'destroy']);

    Route::post('/documents', [DocumentController::class, 'store']);
    Route::delete('/documents/{document}', [DocumentController::class, 'destroy']);

    // Council — Admin, Super Admin
    Route::post('/council-members', [CouncilMemberController::class, 'store']);
    Route::put('/council-members/{councilMember}', [CouncilMemberController::class, 'update']);
    Route::delete('/council-members/{councilMember}', [CouncilMemberController::class, 'destroy']);

    // Complaints — Agent, Admin, Super Admin
    Route::get('/complaints', [ComplaintAdminController::class, 'index']);
    Route::get('/complaints/{complaint}', [ComplaintAdminController::class, 'show']);
    Route::get('/complaints/{complaint}/attachment', [ComplaintAdminController::class, 'attachment']);
    Route::patch('/complaints/{complaint}/status', [ComplaintAdminController::class, 'updateStatus']);
    Route::post('/complaints/{complaint}/replies', [ComplaintAdminController::class, 'reply']);

    // Dashboard sections built on the generic CRUD (role check per section inside each controller).
    foreach ([
        'contracts' => PublicContractAdminController::class,
        'sessions' => SessionAdminController::class,
        'deliberations' => DeliberationAdminController::class,
        'committees' => CommitteeAdminController::class,
        'gallery-albums' => GalleryAlbumAdminController::class,
        'gallery-images' => GalleryImageAdminController::class,
        'videos' => VideoAdminController::class,
        'pages' => PageAdminController::class,
        'douars' => DouarAdminController::class,
        'institutions' => InstitutionAdminController::class,
    ] as $path => $controller) {
        Route::get("/$path", [$controller, 'index']);
        Route::get("/$path/{id}", [$controller, 'show'])->whereNumber('id');
        Route::post("/$path", [$controller, 'store']);
        Route::put("/$path/{id}", [$controller, 'update'])->whereNumber('id');
        Route::delete("/$path/{id}", [$controller, 'destroy'])->whereNumber('id');
    }

    // Site settings — Super Admin only
    Route::get('/settings', [SettingController::class, 'show']);
    Route::put('/settings', [SettingController::class, 'update']);

    // User accounts — Super Admin only (route middleware + UserPolicy)
    Route::middleware('role:super_admin')->group(function () {
        Route::get('/users', [UserController::class, 'index']);
        Route::post('/users', [UserController::class, 'store']);
        Route::put('/users/{user}', [UserController::class, 'update']);
        Route::delete('/users/{user}', [UserController::class, 'destroy']);
    });
});
