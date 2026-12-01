<?php

namespace App\Http\Requests\Auth;

use App\Http\Requests\Concerns\ValidatesEmail;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rules\Password;

// validation runs before the controller ever see the requist

class RegisterRequest extends FormRequest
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
            'name' => ['required', 'string', 'max:255'],
            'email' => [...$this->emailRules(), 'unique:users,email'],
            'password' => ['required', 'string', 'confirmed', Password::defaults()],
            // min:8 is and explicit rule  so declearning it make laravel ignore password::defaults()
            // now the code chages fire the appservice provider to set the default password rules to min:8 and mixedCase

        ];
    }
}
