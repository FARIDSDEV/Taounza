<?php

namespace App\Policies;

use App\Models\User;

// Base policy: a user may act on a model if their role covers its "section"
// (see User::ROLE_SECTIONS). Child policies only declare the section name.
abstract class SectionPolicy
{
    protected string $section;

    public function viewAny(User $user): bool
    {
        return $user->canManage($this->section);
    }

    public function view(User $user, $model = null): bool
    {
        return $user->canManage($this->section);
    }

    public function create(User $user): bool
    {
        return $user->canManage($this->section);
    }

    public function update(User $user, $model = null): bool
    {
        return $user->canManage($this->section);
    }

    public function delete(User $user, $model = null): bool
    {
        return $user->canManage($this->section);
    }
}
