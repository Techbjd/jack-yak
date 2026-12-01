import { cn } from '@/lib/utils';

interface CanvasFadeProps {
    /** Positioning, height and visibility classes for the fade strip. */
    className?: string;
}

/** Transparent-to-canvas gradient that melts a hero image into the page. */
export default function CanvasFade({ className }: CanvasFadeProps) {
    return (
        <div
            aria-hidden
            className={cn(
                'absolute inset-x-0 bg-linear-to-b from-transparent to-canvas',
                className,
            )}
        />
    );
}
