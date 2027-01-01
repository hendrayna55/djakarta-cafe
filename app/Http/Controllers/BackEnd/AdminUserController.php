<?php

namespace App\Http\Controllers\BackEnd;

use App\Models\User;

class AdminUserController extends UserController
{
    protected string $key = 'users.admins';

    protected int $role = User::ROLE_ADMIN;

    protected string $label = 'Admin';

    protected string $description = 'Akun admin yang mengelola staff, member, dan isi portal.';
}
