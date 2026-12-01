import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { designCanvas } from '@/config/theme';

type SectionWidth = 'full' | 'contained';

interface SectionProps {
    children: ReactNode;
    className?: string;
    /** Optional id for in-page anchors (e.g. scroll targets). */
    id?: string;
    /**
     * Horizontal frame. `full` spans the viewport; `contained` is the shared
     * 1440px canvas with its fluid page gutter. Page-level px-/max-w- belongs
     * here, not in `y`; a component's own local inset can stay in `className`.
     */
    width?: SectionWidth;
    /** Vertical rhythm, copied verbatim from the design (pt-/py-/pb-/mt-*). */
    y?: string;
}

const widthClasses: Record<SectionWidth, string> = {
    full: 'w-full',
    contained: designCanvas,
};

export default function Section({
    children,
    className,
    id,
    width = 'full',
    y,
}: SectionProps) {
    return (
        <div id={id} className={cn(widthClasses[width], y, className)}>
            {children}
        </div>
    );
}
