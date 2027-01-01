<?php

namespace App\Http\Middleware;

class EnsureMember extends EnsureRole
{
    protected const MAX_ROLE = 4;
}
