<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Support\AuthSession;
use Illuminate\Database\UniqueConstraintViolationException;
use Illuminate\Http\Request;
use Laravel\Socialite\Facades\Socialite;
use Laravel\Socialite\Two\InvalidStateException;
use Laravel\Socialite\Two\User as SocialiteUser;
use Symfony\Component\HttpFoundation\RedirectResponse;
use Throwable;

class HandleGoogleCallback extends Controller
{
    /**
     * Handle the incoming request.
     */
    public function __invoke(Request $request): RedirectResponse
    {
        try {
            /** @var SocialiteUser $google */
            $google = Socialite::driver('google')->user();
        } catch (InvalidStateException $e) {
            // normal user can face falure state mismatch  -user refreshed the callback url session expired or some one forged or fabricated the link
            return $this->loginError('Google sign-in failed. Please try again.');
        } catch (Throwable $e) {
            report($e);

            // gogole api outages db down and missing typo
            return $this->loginError('Something went wrong. Please try again in a moment.');
        }

        $email = $google->getEmail();

        if (! $email) {
            return $this->loginError('Google did not share an email address. Please register with email instead.');
        }

        $raw = $google->getRaw();
        $verifiedEmail = (bool) ($raw['verified_email'] ?? false);

        $user = User::where('google_id', $google->getId())->first()
            ?? ($verifiedEmail ? User::where('email', $email)->first() : null);

        if ($user) {
            $user->update([
                ...$this->googleIdentity($google),
                'email_verified_at' => $user->email_verified_at ?? now(),
            ]);
        } else {
            try {
                $user = User::create([
                    'name' => $google->getName() ?? 'Google User',
                    'email' => $email,
                    'google_id' => $google->getId(),
                    'avatar' => $google->getAvatar(),
                    'email_verified_at' => now(),
                    'password' => null,
                ]);
            } catch (UniqueConstraintViolationException) {

                $user = User::where('email', $email)->firstOrFail(); // get first result or fail if not found

                if (! $verifiedEmail) {
                    return $this->loginError('A user with this email already exists. Please log in using your existing account.');
                }

                if ($user->google_id === null) {
                    $user->update($this->googleIdentity($google));
                }
            }

        }

        AuthSession::start($request, $user, remember: true);

        return redirect()->intended(route('user'));
    }

    /**
     * Send the user back to the login form with an inline error.
     */
    private function loginError(string $message): RedirectResponse
    {
        return redirect()->route('login')->withErrors(['email' => $message]);
    }

    /**
     * The Google identity attributes to link onto an existing user record.
     *
     * @return array{google_id: string, avatar: string|null}
     */
    private function googleIdentity(SocialiteUser $google): array
    {
        return [
            'google_id' => $google->getId(),
            'avatar' => $google->getAvatar(),
        ];
    }
}
