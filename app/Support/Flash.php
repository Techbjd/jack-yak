<?php

namespace App\Support;

use Illuminate\Contracts\Session\Session;

class Flash
{
    public const SUCCESS = 'success';

    public const AVAILABILITY_SUCCESS = 'availabilitySuccess';

    public const REVIEW_SUCCESS = 'reviewSuccess';

    public const QUIZ_SUCCESS = 'quizSuccess';

    /**
     * Every flash key shared with the Inertia frontend.
     *
     * @var list<string>
     */
    public const KEYS = [
        self::SUCCESS,
        self::AVAILABILITY_SUCCESS,
        self::REVIEW_SUCCESS,
        self::QUIZ_SUCCESS,
    ];

    /**
     * Lazily resolve each flash key from the session for the shared props.
     *
     * @return array<string, \Closure(): mixed>
     */
    public static function shared(Session $session): array
    {
        $props = [];

        foreach (self::KEYS as $key) {
            $props[$key] = fn (): mixed => $session->get($key);
        }

        return $props;
    }
}
