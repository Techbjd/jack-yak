import { useState } from 'react';
import type { AltitudeUnit } from './AltitudeChart';

/**
 * Own m/ft selection for one altitude chart consumer. Each card keeps its
 * independent unit state — the hook only centralizes the default and the
 * `AltitudeUnit` typing.
 */
export function useAltitudeUnit(): {
    unit: AltitudeUnit;
    setUnit: (unit: AltitudeUnit) => void;
} {
    const [unit, setUnit] = useState<AltitudeUnit>('m');
    return { unit, setUnit };
}
