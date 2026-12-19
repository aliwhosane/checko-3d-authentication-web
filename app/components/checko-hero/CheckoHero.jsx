'use client';

import { useEffect, useRef } from 'react';
import initCheckoHero from './init';
import './checko-hero.css';

/* Checko hero: waves to label, on the brand depth gradient (Evergreen → Deep Cyan) under a black overlay.
   Copy lives here. data-hl is the phrase shown in Checko green, data-hl-honey the phrase in honey; both must match the words exactly. A <br /> in a line starts a new row.
   Assets are read from /public/checko-hero/ (change with the assetBase prop). */
export default function CheckoHero({ assetBase = '/checko-hero', shade = 0.68 }) {
  const ref = useRef(null);
  // wire up the animation once the markup is mounted; init returns a cleanup that removes listeners and stops the loop
  useEffect(() => initCheckoHero(ref.current, { assetBase, shade }), [assetBase, shade]);

  return (
    <section className="ck-hero" ref={ref} aria-label="Checko: 3D unclonable anti-counterfeiting">
      <div className="ck-stage" data-ck="stage">
        {/* background layers: relief canvas, vignette and scrim */}
        <canvas className="ck-relief" data-ck="relief" aria-hidden="true" />
        <div className="ck-vignette" data-ck="vignette" />
        <div className="ck-scrim" data-ck="scrim" />

        {/* intro lines that play in turn as the visitor scrolls (data-a / data-b: start and end of each line, 0-1 of the scroll) */}
        <div className="ck-lines">
          <p className="ck-line" data-hl="3D unclonable" data-a="0" data-b=".27">
            World’s 1st truly 3D unclonable anti-counterfeiting technology.
          </p>
          <p className="ck-line" data-hl="protect what matters most." data-hl-honey="The consumers who trust them." data-a=".29" data-b=".47">
            Helping brands protect what matters most.<br />The consumers who trust them.
          </p>
        </div>

        {/* final state: headline and label share one centred row below the header */}
        <div className="ck-row">
        {/* main headline; data-hl is the phrase highlighted in the brand green */}
        <div className="ck-copy" data-ck="copy">
          <h1 data-ck="h1" data-hl="proof of authenticity">Give every product its own unique verifiable proof of authenticity.</h1>
        </div>

        {/* the label: nested wrappers so zoom, tilt and shine can be animated independently */}
        <div className="ck-tagbox" data-ck="tagbox">
          <div className="ck-tagzoom" data-ck="tagzoom">
            <div className="ck-tagtilt" data-ck="tagtilt">
              <div className="ck-tag" data-ck="tag" />
              <div className="ck-shine" data-ck="shine" />
            </div>
          </div>
        </div>
        </div>

        {/* small HUD pills describing the current view */}
        <div className="ck-hud" data-ck="hud" aria-hidden="true">
          <div className="ck-hud-l">
            <span className="ck-pill">Checko label · A0000001</span>
            <span className="ck-pill" data-ck="hud-view">View · at an angle</span>
          </div>
          <span className="ck-pill ck-hud-r" data-ck="hud-chip"><span className="ck-dot" /><span>Raised 3D pattern</span></span>
        </div>

        {/* scroll cue and progress rail */}
        <div className="ck-cue" data-ck="cue" aria-hidden="true"><span className="ck-mouse" />Scroll to explore</div>
        <div className="ck-rail" aria-hidden="true"><b><i /></b><b><i /></b><b><i /></b></div>
      </div>
    </section>
  );
}
