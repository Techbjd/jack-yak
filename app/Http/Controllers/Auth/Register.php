<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Http\Requests\Auth\RegisterRequest;
use App\Models\User;
use App\Support\AuthSession;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class Register extends Controller
{
    public function show(): Response
    {
        return Inertia::render('Register');
    }

    public function __invoke(RegisterRequest $request): RedirectResponse
    {
        $user = User::create($request->validated());

        AuthSession::start($request, $user);

        return to_route('user');
    }
}
