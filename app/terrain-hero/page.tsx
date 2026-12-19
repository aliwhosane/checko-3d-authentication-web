import type { Metadata } from 'next';
import SiteHeader from '../components/site-header';
import SmoothScroll from '../components/smooth-scroll';
import TerrainHero from '../components/checko-hero-terrain/TerrainHero';

export const metadata: Metadata = { title: 'Terrain hero', robots: { index: false } };

/* The original home hero (3D dotted terrain), kept here after the home page moved to the hero-2 design. */
export default function TerrainHeroPage() {
  return (
    <>
      <SiteHeader />
      <main><TerrainHero /></main>
      <SmoothScroll />
    </>
  );
}
