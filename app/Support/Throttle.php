<?php

namespace App\Support;

class Throttle
{
    /**
     * Build a rate-limit lockout message. Every variant must start with
     * "Too many" because the frontend detects lockout by that prefix.
     */
    public static function message(int $seconds, string $context = 'attempts'): string
    {
        return "Too many {$context}. Try again in {$seconds} seconds.";
    }
}
