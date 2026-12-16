<?php

namespace App\Policies;

use App\Models\User;

// Only Super Admins manage accounts. Nobody may delete themselves.
class UserPolicy extends SectionPolicy
{
    protected string $section = 'users';

    public function delete(User $user, $model = null): bool
    {
        return $user->canManage('users') && $model && $model->id !== $user->id;
    }
}
