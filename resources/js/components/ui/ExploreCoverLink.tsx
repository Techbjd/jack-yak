import { Link } from '@inertiajs/react';
import type { ReactNode } from 'react';

interface ExploreCoverLinkProps {
    href: string;
    /** Card name — renders the shared `Explore ${name}` accessible label. */
    name: string;
    className?: string;
    children?: ReactNode;
}

/**
 * Inertia link carrying the shared `Explore ${name}` accessible label for
 * clickable covers (full-image overlays, corner actions, mobile thumbs).
 * The covered content is passed as children so each surface keeps its own
 * markup.
 */
export default function ExploreCoverLink({
    href,
    name,
    className,
    children,
}: ExploreCoverLinkProps) {
    return (
        <Link href={href} aria-label={`Explore ${name}`} className={className}>
            {children}
        </Link>
    );
}
