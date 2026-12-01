import type { ReactNode } from 'react';

/** Recharts-injected props a custom axis tick element receives. */
export interface TickProps {
    x?: number;
    y?: number;
    payload?: { value?: string };
}

export interface RotatedTickProps extends TickProps {
    /** Rotation in degrees around the text anchor point. */
    angle: number;
    /** Vertical offset from the tick anchor to the text baseline. */
    offsetY: number;
    fontSize: number;
    textAnchor: 'start' | 'middle' | 'end';
    className: string;
}

/**
 * Dark rounded tooltip body shared by the itinerary Recharts tooltips.
 * Recharts clones `content` elements, so the visible markup is rendered by
 * the tooltip components themselves inside this shell.
 */
export function ChartTooltipShell({
    children,
}: {
    children: ReactNode;
}): React.JSX.Element {
    return (
        <div className="font-inter shadow-card bg-bubble rounded-md px-2.5 py-1.5 text-xs leading-5 font-semibold whitespace-nowrap text-white">
            {children}
        </div>
    );
}

/** Shared vertical hover line drawn behind Recharts tooltips. */
export const chartCursor = {
    stroke: 'var(--color-chart-line)',
    strokeOpacity: 0.3,
};

/**
 * Rotated SVG axis label shared by the itinerary charts. Used through a
 * per-chart wrapper (Recharts injects its own `className` onto the tick
 * element, which would override one passed inline).
 */
export function RotatedTick({
    x = 0,
    y = 0,
    payload,
    angle,
    offsetY,
    fontSize,
    textAnchor,
    className,
}: RotatedTickProps): React.JSX.Element {
    const baseline = y + offsetY;
    return (
        <text
            x={x}
            y={baseline}
            textAnchor={textAnchor}
            fontSize={fontSize}
            transform={`rotate(${angle} ${x} ${baseline})`}
            className={className}
        >
            {payload?.value}
        </text>
    );
}
