<?php

namespace App\Http\Requests\Auth;

use App\Http\Requests\Concerns\ValidatesEmail;
use App\Support\Throttle;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Validation\ValidationException;

// check howmany time the reset link is being sent if 6 times stop sending reset message

class ForgotPasswordRequest extends FormRequest
{
    use ValidatesEmail;

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'email' => $this->emailRules(),
        ];
    }

    public function prepareForValidation(): void
    {
        if ($email = $this->input('email')) {
            $key = 'forgot-password:'.strtolower($email);

            if (RateLimiter::tooManyAttempts($key, 6)) {
                throw ValidationException::withMessages([
                    'email' => Throttle::message(RateLimiter::availableIn($key), 'reset attempts'),
                ]);

            }
            RateLimiter::hit($key, 60);
        }
    }
}
