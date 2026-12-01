<?php

namespace App\Support;

use Illuminate\Contracts\Auth\Authenticatable;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class AuthSession
{
    /**
     * Log the given user in and rotate the session id in one step.
     */
    public static function start(Request $request, Authenticatable $user, bool $remember = false): void
    {
        Auth::login($user, $remember);

        $request->session()->regenerate();
    }
}
