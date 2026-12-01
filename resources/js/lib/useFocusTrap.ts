import { useEffect, useRef, type RefObject } from 'react';

/** Elements Tab may move focus between inside a trapped container. */
const focusableSelector =
    'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

interface UseFocusTrapOptions {
    /** Trapped container whose focusables cycle on Tab. */
    ref: RefObject<HTMLElement | null>;
    /** Trap is live while true. */
    active: boolean;
    /** Called when Escape is pressed while the trap is live. */
    onClose: () => void;
    /**
     * Where focus lands on activation: the container itself (`self`,
     * for dialog panels carrying `tabIndex={-1}`) or its first
     * focusable (`first`). Defaults to `first`.
     */
    initialFocus?: 'self' | 'first';
}

/**
 * Modal focus trap shared by `Modal` and the header mobile menu:
 * Escape calls `onClose`, Tab wraps between the first and last
 * focusable, body scroll is locked, and the previously-focused element
 * is restored on close or unmount.
 */
export function useFocusTrap({
    ref,
    active,
    onClose,
    initialFocus = 'first',
}: UseFocusTrapOptions): void {
    const onCloseRef = useRef(onClose);

    useEffect(() => {
        onCloseRef.current = onClose;
    }, [onClose]);

    useEffect(() => {
        if (!active) {
            return;
        }
        const container = ref.current;
        const previouslyFocused = document.activeElement as HTMLElement | null;
        const previousOverflow = document.body.style.overflow;
        const previousPaddingRight = document.body.style.paddingRight;
        // Overflow:hidden removes the scrollbar; pad the body by its width
        // so the layout does not shift horizontally while a modal is open.
        const scrollbarWidth =
            window.innerWidth - document.documentElement.clientWidth;
        document.body.style.overflow = 'hidden';
        if (scrollbarWidth > 0) {
            document.body.style.paddingRight = `${scrollbarWidth}px`;
        }

        const getFocusables = () =>
            container?.querySelectorAll<HTMLElement>(focusableSelector) ?? [];

        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                onCloseRef.current();
                return;
            }
            if (e.key !== 'Tab') {
                return;
            }
            const focusables = getFocusables();
            if (focusables.length === 0) {
                e.preventDefault();
                return;
            }
            const first = focusables[0];
            const last = focusables[focusables.length - 1];
            if (e.shiftKey && document.activeElement === first) {
                e.preventDefault();
                last.focus();
            } else if (!e.shiftKey && document.activeElement === last) {
                e.preventDefault();
                first.focus();
            }
        };

        document.addEventListener('keydown', onKey);
        if (initialFocus === 'self') {
            container?.focus();
        } else {
            getFocusables()[0]?.focus();
        }
        return () => {
            document.removeEventListener('keydown', onKey);
            document.body.style.overflow = previousOverflow;
            document.body.style.paddingRight = previousPaddingRight;
            previouslyFocused?.focus();
        };
    }, [active, initialFocus, ref]);
}
