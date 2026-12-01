/**
 * Unit conversions shared by chart and card consumers. The formatted
 * variant keeps the `en-US` thousands separators the call sites already
 * used.
 */

export const metersToFeet = (meters: number): number =>
    Math.round(meters * 3.28084);

/** Rounded feet with `en-US` grouping, e.g. `18,044`. */
export const formatFeet = (meters: number): string =>
    metersToFeet(meters).toLocaleString('en-US');

export const celsiusToFahrenheit = (celsius: number): number =>
    Math.round((celsius * 9) / 5 + 32);
