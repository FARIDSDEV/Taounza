<?php

namespace App\Http\Controllers\Api\Admin;

use App\Models\Committee;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\Request;

class CommitteeAdminController extends CrudController
{
    protected string $model = Committee::class;
    protected string $section = 'council';
    protected array $files = [];
    protected array $extra = ['member_ids'];
    protected array $with = ['members'];
    protected string $orderBy = 'id';
    protected string $orderDir = 'asc';

    protected function rules(?int $id = null): array
    {
        return [
            'name_ar' => ['required', 'string', 'max:255'],
            'name_fr' => ['required', 'string', 'max:255'],
            'description_ar' => ['nullable', 'string'],
            'description_fr' => ['nullable', 'string'],
            'member_ids' => ['nullable', 'array'],
            'member_ids.*' => ['integer', 'exists:council_members,id'],
        ];
    }

    protected function saved(Model $model, Request $request): void
    {
        if ($request->has('member_ids')) {
            $model->members()->sync($request->input('member_ids', []));
        }
    }

    protected function present(Model $model): array
    {
        $data = parent::present($model);
        unset($data['members']);
        $data['member_ids'] = $model->members->pluck('id')->all();
        $data['members_count'] = count($data['member_ids']);

        return $data;
    }
}
