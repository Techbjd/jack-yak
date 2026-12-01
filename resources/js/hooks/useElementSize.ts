import { useEffect, useRef, useState } from 'react';

export interface ElementSize {
    width: number;
    height: number;
}

/**
 * Tracks an element's content-box size with a ResizeObserver.
 *
 * Used where a chart library needs a concrete pixel size and a percentage
 * based container cannot settle to the final layout width.
 */
export default function useElementSize<T extends HTMLElement>() {
    const ref = useRef<T>(null);
    const [size, setSize] = useState<ElementSize>({ width: 0, height: 0 });

    useEffect(() => {
        const element = ref.current;

        if (!element) {
            return;
        }

        const observer = new ResizeObserver(([entry]) => {
            const { width, height } = entry.contentRect;
            setSize({
                width: Math.round(width),
                height: Math.round(height),
            });
        });

        observer.observe(element);

        return () => observer.disconnect();
    }, []);

    return { ref, size };
}
