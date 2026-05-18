"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { QuickRequestForm } from "@/components/CTA/QuickRequestForm";
import type { EquipmentKind } from "@/lib/quickRequest";

export type { EquipmentKind };

type Props = {
  isOpen: boolean;
  onClose: () => void;
  initialKind: EquipmentKind;
};

function CloseIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M6 6 18 18M18 6 6 18" />
    </svg>
  );
}

export function QuickRequestModal({ isOpen, onClose, initialKind }: Props) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen, onClose]);

  if (!mounted || !isOpen) return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal
      aria-labelledby="quick-request-title"
      className="fixed inset-0 z-[90]"
    >
      <div
        aria-hidden
        onMouseDown={(event) => {
          event.preventDefault();
          onClose();
        }}
        className="absolute inset-0 bg-ink-950/75 backdrop-blur-sm"
      />

      <div className="pointer-events-none absolute inset-0 flex items-center justify-center p-4 sm:p-6">
        <div className="pointer-events-auto relative flex max-h-[min(92dvh,900px)] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-white/10 bg-ink-950 shadow-[0_40px_100px_-30px_rgba(0,0,0,0.8)]">
          <div className="flex shrink-0 items-start justify-between gap-4 border-b border-white/10 px-5 py-4 sm:px-7">
            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] text-accent-400/90">
                Быстрый запрос
              </p>
              <h3
                id="quick-request-title"
                className="mt-1 font-display text-2xl font-semibold text-white"
              >
                Заявка за 1 минуту
              </h3>
            </div>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/80 transition hover:border-white/40 hover:bg-white/5 hover:text-white"
            >
              <CloseIcon />
            </button>
          </div>

          <div className="min-h-0 overflow-y-auto overscroll-contain">
            <QuickRequestForm
              key={`${initialKind}-${isOpen}`}
              initialKind={initialKind}
              onCloseAfterSubmit={onClose}
              className="!px-5 !py-6 sm:!px-7 sm:!py-7"
            />
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
