<?php

namespace App\Http\Controllers\BackEnd;

use App\Models\User;

class MemberUserController extends UserController
{
    protected string $key = 'users.members';

    protected int $role = User::ROLE_MEMBER;

    protected string $label = 'Member';

    protected string $description = 'Akun pelanggan yang terdaftar sebagai member.';
}
