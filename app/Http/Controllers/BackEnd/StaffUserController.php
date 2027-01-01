<?php

namespace App\Http\Controllers\BackEnd;

use App\Models\User;

class StaffUserController extends UserController
{
    protected string $key = 'users.staff';

    protected int $role = User::ROLE_STAFF;

    protected string $label = 'Staff';

    protected string $description = 'Akun staff yang melayani operasional kafe.';
}
