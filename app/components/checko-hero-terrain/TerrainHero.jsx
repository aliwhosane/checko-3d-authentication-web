'use client';
import { useEffect, useRef } from 'react';
import { markup } from './markup';
import { initTerrainHero } from './init';
import './checko-hero.css';

/* Drop-in hero. Put checko-logo.png in /public (or pass another logo URL).
   If the site header is fixed above the hero, pass its height as headerOffset so the pinned stage sits under it. */
export default function TerrainHero({ logo = '/checko-logo.png', headerOffset = 0 }) {
  const ref = useRef(null);
  useEffect(() => {
    if (!ref.current) return;
    return initTerrainHero(ref.current, { logo });
  }, [logo]);
  return (
    <section
      ref={ref}
      className="tk-hero"
      style={{ '--tk-top': `${headerOffset}px` }}
      dangerouslySetInnerHTML={{ __html: markup }}
    />
  );
}
