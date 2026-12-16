<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Complaint;
use App\Models\CouncilMember;
use App\Models\Document;
use App\Models\News;
use App\Models\Project;
use App\Models\PublicContract;
use Illuminate\Http\Request;

// GET /api/admin/stats — dashboard figures. Each block is returned only if the
// user's role covers that section; otherwise it is null (the UI hides it).
class StatsController extends Controller
{
    private const PROJECT_STATUSES = ['planned', 'ongoing', 'done', 'stopped'];
    private const COMPLAINT_STATUSES = ['new', 'processing', 'processed', 'rejected'];

    public function __invoke(Request $request)
    {
        $user = $request->user();
        $can = fn (string $s) => $user->canManage($s);

        return response()->json([
            'counts' => [
                'news' => $can('news') ? News::count() : null,
                'projects' => $can('projects') ? Project::count() : null,
                'documents' => $can('documents') ? Document::count() : null,
                'contracts' => $can('contracts') ? PublicContract::count() : null,
                'complaints' => $can('complaints') ? Complaint::count() : null,
                'council_members' => $can('council') ? CouncilMember::count() : null,
            ],
            'charts' => [
                'news_by_month' => $can('news') ? $this->newsByMonth() : null,
                'projects_by_status' => $can('projects') ? $this->byStatus(Project::class, self::PROJECT_STATUSES) : null,
                'complaints_by_status' => $can('complaints') ? $this->byStatus(Complaint::class, self::COMPLAINT_STATUSES) : null,
            ],
        ]);
    }

    // Last 12 months (including empty ones), grouped in PHP so it works on any DB.
    private function newsByMonth(): array
    {
        $start = now()->startOfMonth()->subMonths(11);

        $perMonth = News::query()
            ->where('created_at', '>=', $start)
            ->pluck('created_at')
            ->groupBy(fn ($d) => $d->format('Y-m'))
            ->map->count();

        $months = [];
        for ($i = 0; $i < 12; $i++) {
            $key = $start->copy()->addMonths($i)->format('Y-m');
            $months[] = ['month' => $key, 'count' => (int) ($perMonth[$key] ?? 0)];
        }

        return $months;
    }

    private function byStatus(string $model, array $statuses): array
    {
        $rows = $model::query()->selectRaw('status, COUNT(*) as total')->groupBy('status')->pluck('total', 'status');

        return collect($statuses)->mapWithKeys(fn ($s) => [$s => (int) ($rows[$s] ?? 0)])->all();
    }
}
