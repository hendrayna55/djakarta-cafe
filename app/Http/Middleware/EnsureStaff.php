<?php

namespace App\Http\Middleware;

class EnsureStaff extends EnsureRole
{
    protected const MAX_ROLE = 3;
}
