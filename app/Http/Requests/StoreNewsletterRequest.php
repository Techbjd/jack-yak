<?php

namespace App\Http\Requests;

use App\Http\Requests\Concerns\ValidatesEmail;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class StoreNewsletterRequest extends FormRequest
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
            // No `unique` rule (Task 8b): the controller de-dupes via
            // updateOrCreate, so a repeat subscriber gets the same happy path
            // as a first-timer instead of a validation error.
            'email' => $this->emailRules(),
        ];
    }
}
