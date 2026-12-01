<?php

return [
    /*
    |--------------------------------------------------------------------------
    | Quiz answer whitelist
    |--------------------------------------------------------------------------
    |
    | Allowed values per answer key, mirroring the option lists in
    | resources/js/config/quiz.ts. The quiz submission request validates
    | against this list, so the UI and the server share one contract.
    |
    */

    'answers' => [
        'experience' => [
            'Trekking & Hiking',
            'Cultural Heritage',
            'Wildlife Safari',
            'Lakeside Retreat',
            'Spiritual Journey',
            'Adventure Sports',
        ],
        'companion' => [
            'Solo',
            'Partner',
            'Family',
            'Friends',
            'Group Tour',
        ],
        'duration' => [
            '1–3 Days',
            '4–7 Days',
            '8–12 Days',
            '13+ Days',
        ],
        'activity' => [
            'Relaxed',
            'Moderate',
            'Active',
            'Adventure',
        ],
        'season' => [
            'Spring',
            'Summer',
            'Autumn',
            'Winter',
        ],
    ],
];
