import { type RefObject, useLayoutEffect } from 'react';

/** The app shell's `<main>`: the fallback when the focused element disappears. */
export const focusMain = () => document.getElementById('main')?.focus({ preventScroll: true });

/**
 * When a focused control disappears together with its `<li>`, moves focus to the same kind of
 * control in a neighbouring item, so keyboard users keep their place in the list.
 */
export function useKeepFocusInList(controlRef: RefObject<HTMLElement | null>): void {
  // Layout cleanup runs while the element is still in the document.
  useLayoutEffect(() => {
    const control = controlRef.current;
    return () => {
      if (!control || document.activeElement !== control) return;
      const item = control.closest('li');
      const neighbour = item?.nextElementSibling ?? item?.previousElementSibling;
      const next = neighbour?.querySelector<HTMLElement>(control.tagName);
      if (next) next.focus();
      else focusMain();
    };
  }, [controlRef]);
}
