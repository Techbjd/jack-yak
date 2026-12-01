/** Constrain a page number to the valid `1..totalPages` range. */
export const clampPage = (page: number, totalPages: number): number =>
    Math.min(totalPages, Math.max(1, page));
