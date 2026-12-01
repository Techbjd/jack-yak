<?php

namespace App\Http\Requests;

use App\Http\Requests\Concerns\ValidatesEmail;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreQuizSubmissionRequest extends FormRequest
{
    use ValidatesEmail;

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        $rules = [
            'name' => ['required', 'string', 'max:255'],
            'email' => $this->emailRules(),
            'answers' => ['required', 'array'],
        ];

        // Every answer key the form submits is required and constrained to
        // the shared whitelist in config/quiz.php (mirrors the UI options).
        foreach (config('quiz.answers') as $key => $allowed) {
            $rules["answers.{$key}"] = [
                'required',
                'string',
                Rule::in($allowed),
            ];
        }

        return $rules;
    }
}
