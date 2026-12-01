<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Http\Requests\Auth\LoginRequest;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;
use Symfony\Component\HttpFoundation\Response as SymfonyResponse;

class Login extends Controller
{
    public function show(): Response
    {
        return Inertia::render('Login');
    }

    public function __invoke(LoginRequest $request): RedirectResponse|SymfonyResponse
    {
        $request->authenticate();

        /** @var SymfonyResponse|RedirectResponse $redirect */
        $redirect = redirect()->intended(route('user'));

        return $redirect;
    }
}
