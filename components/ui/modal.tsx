"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { useLenis } from "lenis/react";

type ModalProps = {
  open: boolean;
  onClose: () => void;
  label: string;
  children: ReactNode;
  className?: string;
};

/**
 * Full-screen native <dialog>. Native gives us focus trapping, Escape
 * handling and a top-layer backdrop without a portal or focus library.
 */
export function Modal({
  open,
  onClose,
  label,
  children,
  className,
}: ModalProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const lenis = useLenis();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
      // Focus the dialog shell rather than the first control so the
      // close button does not open with a full focus ring.
      dialog.focus({ preventScroll: true });
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    lenis?.stop();
    return () => lenis?.start();
  }, [lenis, open]);

  return (
    <dialog
      ref={ref}
      aria-label={label}
      tabIndex={-1}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClose={() => {
        if (open) onClose();
      }}
      className={className}
    >
      <div
        className="dialog-panel"
        onClick={(event) => {
          if (event.target === event.currentTarget) onClose();
        }}
      >
        {children}
      </div>
    </dialog>
  );
}
