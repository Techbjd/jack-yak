import { useEffect, useState } from 'react';

/**
 * Subscribe to a CSS media query. Starts as `false` until mounted so it
 * stays safe during SSR.
 */
export function useMediaQuery(query: string): boolean {
    const [matches, setMatches] = useState(false);

    useEffect(() => {
        const mq = window.matchMedia(query);
        const sync = (): void => setMatches(mq.matches);
        sync();
        mq.addEventListener('change', sync);
        return () => mq.removeEventListener('change', sync);
    }, [query]);

    return matches;
}
