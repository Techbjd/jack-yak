<?php

namespace App\Http\Requests\Auth;

use App\Http\Requests\Concerns\ValidatesEmail;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rules\Password;

class ResetPasswordRequest extends FormRequest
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
            'token' => ['required'],
            'email' => $this->emailRules(),
            'password' => ['required', 'confirmed', Password::defaults()],
        ];
    }

    /**
     * Get the credentials for the password reset attempt.
     *
     * @return array<string, mixed>
     */
    public function credentials(): array
    {
        return $this->only('email', 'password', 'password_confirmation', 'token');
    }
}
