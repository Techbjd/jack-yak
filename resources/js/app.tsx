import { createInertiaApp } from '@inertiajs/react';

const appName = import.meta.env.VITE_APP_NAME || 'JackYak';
void createInertiaApp({
    title: (title) => (title ? `${title} - ${appName}` : appName),
    // `--color-progress` lives in app.css `@theme` — the single source of truth.
    progress: {
        color: 'var(--color-progress)',
    },
});
