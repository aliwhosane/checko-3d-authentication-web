'use client';

import { useSyncExternalStore } from 'react';

/**
 * One shared fact between the hero and the Scan to verify demo: has the label the hero develops
 * landed on the product yet? Until it has, the demo's phone waits; the moment it lands, the scan starts.
 * With no hero scene running (reduced motion, no JS) the label counts as docked and the demo plays as usual.
 */
let docked = true;
const listeners = new Set<() => void>();

export function setLabelDocked(next: boolean) {
  if (docked === next) return;
  docked = next;
  listeners.forEach(fn => fn());
}

const subscribe = (fn: () => void) => { listeners.add(fn); return () => { listeners.delete(fn); }; };

export function useLabelDocked() {
  return useSyncExternalStore(subscribe, () => docked, () => true);
}

