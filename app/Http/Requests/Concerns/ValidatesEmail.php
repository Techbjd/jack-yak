<?php

namespace App\Http\Requests\Concerns;

trait ValidatesEmail
{
    /**
     * The canonical validation rules for an email address field.
     *
     * @return list<string>
     */
    protected function emailRules(): array
    {
        return ['required', 'string', 'email', 'max:255'];
    }
}
