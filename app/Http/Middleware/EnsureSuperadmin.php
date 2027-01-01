<?php

namespace App\Http\Middleware;

class EnsureSuperadmin extends EnsureRole
{
    protected const MAX_ROLE = 1;
}
