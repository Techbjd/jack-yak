import { useRef, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useFocusTrap } from '@/lib/useFocusTrap';
import { modalCopy } from '@/config/site';

interface ModalProps {
    open: boolean;
    onClose: () => void;

    label: string;
    children: ReactNode;
    /** Extra panel classes (merged via `cn`, so they override the defaults). */
    panelClassName?: string;
}

export default function Modal({
    open,
    onClose,
    label,
    children,
    panelClassName,
}: ModalProps) {
    const panelRef = useRef<HTMLDivElement>(null);

    useFocusTrap({ ref: panelRef, active: open, onClose, initialFocus: 'self' });

    if (!open) {
        return null;
    }

    // Portalled to <body> so the dialog always paints above page sections
    // (e.g. Home's `relative z-10` Sections), which would otherwise trap a
    // fixed overlay in their own stacking context.
    return typeof document === 'undefined'
        ? null
        : createPortal(
        <div className="fixed inset-0 z-modal flex items-end justify-center sm:items-center sm:p-6">
            <div
                aria-hidden
                className="absolute inset-0 bg-black/50"
                onMouseDown={onClose}
            />
            <div
                ref={panelRef}
                role="dialog"
                aria-modal="true"
                aria-label={label}
                tabIndex={-1}
                className={cn(
                    'relative flex max-h-full w-full max-w-4xl flex-col overflow-y-auto rounded-t-2xl bg-white p-6 outline-none sm:rounded-2xl md:p-10',
                    panelClassName,
                )}
            >
                <button
                    type="button"
                    aria-label={modalCopy.closeLabel}
                    onClick={onClose}
                    className="text-ink absolute top-4 right-4 flex size-9 items-center justify-center rounded-full transition-opacity hover:opacity-70 md:top-6 md:right-6"
                >
                    <X aria-hidden className="size-5 md:size-6" />
                </button>
                {children}
            </div>
        </div>,
        document.body,
    );
}
