"use client";

import { useEffect } from "react";

/**
 * Robust body-scroll lock.
 *
 * - Reference-counted so multiple callers (preloader, nav menu, ...) can lock/unlock
 *   independently; scroll is restored only once every caller has unlocked.
 * - Locks both <body> and <html> (Firefox scrolls the root element).
 * - Saves and restores each element's previous inline `overflow` value so unlocking
 *   never clobbers a style that was already set.
 * - Exposes a declarative React hook `useBodyScrollLock(isLocked)`.
 */

let lockCount = 0;

/**
 * Captured inline styles for every element we lock, so we can restore them exactly.
 */
type Captured = {
  element: HTMLElement;
  overflow: string;
  touchAction: string;
};
const captured: Captured[] = [];

function isCaptured(el: HTMLElement): boolean {
  return captured.some((entry) => entry.element === el);
}

function capture(el: HTMLElement): void {
  if (isCaptured(el)) return;
  captured.push({
    element: el,
    overflow: el.style.overflow,
    touchAction: el.style.touchAction,
  });
}

function release(el: HTMLElement): void {
  const index = captured.findIndex((entry) => entry.element === el);
  if (index === -1) return;
  const entry = captured.splice(index, 1)[0];
  entry.element.style.overflow = entry.overflow;
  entry.element.style.touchAction = entry.touchAction;
}

function scrollElements(): HTMLElement[] {
  if (typeof document === "undefined") return [];
  const els: HTMLElement[] = [];
  const body = document.body;
  const html = document.documentElement;
  if (body) els.push(body);
  if (html && html !== body) els.push(html);
  return els;
}

/** Lock body (and html) scroll. Only applies styles when the first caller locks. */
export function lockBodyScroll(): void {
  lockCount += 1;
  if (lockCount === 1) {
    for (const el of scrollElements()) {
      capture(el);
      el.style.overflow = "hidden";
    }
  }
}

/** Unlock body scroll. Only restores styles when all callers have unlocked. */
export function unlockBodyScroll(): void {
  lockCount = Math.max(0, lockCount - 1);
  if (lockCount === 0) {
    while (captured.length > 0) {
      release(captured[0].element);
    }
  }
}

/** Force-unlock all scroll locks (safety net). */
export function forceUnlockBodyScroll(): void {
  lockCount = 0;
  while (captured.length > 0) {
    release(captured[0].element);
  }
}

/**
 * Declarative scroll lock.
 * Locks when `isLocked` becomes true, unlocks when it becomes false or the
 * component unmounts (guaranteeing scroll is restored on navigation/away).
 */
export function useBodyScrollLock(isLocked: boolean): void {
  useEffect(() => {
    if (isLocked) {
      lockBodyScroll();
    }
    return () => {
      unlockBodyScroll();
    };
  }, [isLocked]);
}
