<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

/**
 * Role: 1 = superadmin, 2 = admin, 3 = staff, 4 = member.
 * Role dengan angka lebih kecil selalu mendapat akses role di bawahnya.
 */
abstract class EnsureRole
{
    protected const MAX_ROLE = 1;

    public function handle(Request $request, Closure $next): Response
    {
        $role = (int) $request->user()?->role;

        abort_unless($role >= 1 && $role <= static::MAX_ROLE, 403);

        return $next($request);
    }
}
