<?php

namespace App\Http\Middleware;

class EnsureAdmin extends EnsureRole
{
    protected const MAX_ROLE = 2;
}
