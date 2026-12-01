import { cn } from '@/lib/utils';
import {
    itinUnitPillActive,
    itinUnitPillBase,
    itinUnitPillIdle,
} from '@/config/theme';

interface UnitToggleOption<T extends string> {
    value: T;
    label: string;
}

interface UnitToggleProps<T extends string> {
    /** Currently selected unit value. */
    unit: T;
    onChange: (unit: T) => void;
    options: ReadonlyArray<UnitToggleOption<T>>;
    /** Extra classes appended to every pill (e.g. leading tweaks). */
    className?: string;
}

const unitPill = (active: boolean, extra?: string): string =>
    cn(
        itinUnitPillBase,
        'h-alt-pill cursor-pointer px-3',
        extra,
        active ? itinUnitPillActive : itinUnitPillIdle,
    );

/**
 * Row of `aria-pressed` unit pills (m/ft, C/F) in the shared itinerary
 * style. Renders the buttons inline so it inherits the spacing of the row
 * it is placed in; each consumer keeps its own unit state.
 */
export default function UnitToggle<T extends string>({
    unit,
    onChange,
    options,
    className,
}: UnitToggleProps<T>) {
    return (
        <>
            {options.map((option) => (
                <button
                    key={option.value}
                    type="button"
                    aria-pressed={unit === option.value}
                    onClick={() => onChange(option.value)}
                    className={unitPill(unit === option.value, className)}
                >
                    {option.label}
                </button>
            ))}
        </>
    );
}
