import { useCallback, useState } from 'react';

/**
 * Open/close state for one `<XModal open onClose>` pair, so call sites
 * stop repeating the `useState(false)` + inline `setXOpen(false)` wiring.
 *
 * @returns `[open, openModal, closeModal]` — pass the flags straight to
 * the modal: `open={open}` / `onClose={closeModal}`.
 */
export function useModalState(): readonly [boolean, () => void, () => void] {
    const [open, setOpen] = useState(false);
    const openModal = useCallback(() => setOpen(true), []);
    const closeModal = useCallback(() => setOpen(false), []);
    return [open, openModal, closeModal] as const;
}
