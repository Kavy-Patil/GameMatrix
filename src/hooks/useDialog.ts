import { RefObject, useEffect, useRef } from 'react';

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

// The page behind can scroll again only when the last dialog has closed
let openDialogs = 0;

/**
 * Makes a pop-up or drawer behave like one: Escape closes it, Tab stays inside it, the page behind
 * does not scroll, and afterwards the focus goes back to where it was.
 * Put the returned ref on the box that holds the content.
 */
export function useDialog<T extends HTMLElement = HTMLDivElement>(isOpen: boolean, onClose: () => void): RefObject<T> {
  const ref = useRef<T>(null);
  const latestOnClose = useRef(onClose);
  latestOnClose.current = onClose;

  useEffect(() => {
    if (!isOpen) return;

    const previousFocus = document.activeElement as HTMLElement | null;
    const getFocusable = () =>
      Array.from(ref.current?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? []).filter(
        (element) => element.getClientRects().length > 0
      );

    openDialogs++;
    document.body.style.overflow = 'hidden';
    getFocusable()[0]?.focus({ preventScroll: true });

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        latestOnClose.current();
        return;
      }
      if (e.key !== 'Tab') return;

      const focusable = getFocusable();
      if (focusable.length === 0) return;
      const edge = e.shiftKey ? focusable[0] : focusable[focusable.length - 1];
      if (document.activeElement === edge || !ref.current?.contains(document.activeElement)) {
        e.preventDefault();
        (e.shiftKey ? focusable[focusable.length - 1] : focusable[0]).focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      openDialogs--;
      if (openDialogs === 0) document.body.style.overflow = '';
      previousFocus?.focus({ preventScroll: true });
    };
  }, [isOpen]);

  return ref;
}
