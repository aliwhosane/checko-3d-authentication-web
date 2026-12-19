'use client';

import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

/** True when the visitor asked for reduced motion. It is read only after mount: the server cannot know it,
 *  so the first client render has to match the server's HTML. */
export function useStill() {
  const pref = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted && pref === true;
}
