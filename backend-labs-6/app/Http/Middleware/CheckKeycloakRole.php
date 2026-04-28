<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Symfony\Component\HttpFoundation\Response;

class CheckKeycloakRole
{
    public function handle(Request $request, Closure $next, string $resource, string $role): Response
    {
        if (!Auth::check()) {
            abort(401, 'Unauthorized');
        }

        if (!Auth::hasRole($resource, $role)) {
            abort(403, 'Forbidden: required role is missing');
        }

        return $next($request);
    }
}
