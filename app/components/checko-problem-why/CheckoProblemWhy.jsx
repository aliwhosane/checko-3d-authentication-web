"use client";
/* Checko: the problem + why Checko, as one pinned scene.
   The animation code lives in /public/checko (plain scripts, loaded once in order). This component renders the markup and starts them. */
import { useEffect, useRef } from "react";
import "./checko-problem-why.css";

/** Folder in /public that holds the plain-script animation code. */
const BASE = "/checko/";
/** Scripts to load, in order: later ones depend on earlier ones (land map, relief height map, labels, globe, scene). */
const SCRIPTS = ["img/land.js", "img/relief.js", "labels.js", "globe.js", "why.js"];
/** Shared promise so the scripts load only once, even if the component mounts again. */
let loading = null;
/** Loads the scripts one after another and resolves when all are ready. */
function loadAll(){
  if (loading) return loading;
  window.CK_BASE = BASE;
  /* use the site's own fonts (next/font gives them generated family names), so the canvas and the label art match the page */
  const cs = getComputedStyle(document.documentElement), v = n => cs.getPropertyValue(n).trim();
  window.CK_FONTS = { display: v("--font-display"), sans: v("--font-sans"), mono: v("--font-mono") };
  loading = SCRIPTS.reduce((p, src) => p.then(() => new Promise((res, rej) => {
    const s = document.createElement("script"); s.src = BASE + src; s.async = false; s.onload = res; s.onerror = () => rej(new Error("Could not load " + BASE + src));
    document.head.appendChild(s);
  })), Promise.resolve());
  return loading;
}

/** Home page "problem" + "why Checko" scene: two stacked sections animated by the scripts above. */
export default function CheckoProblemWhy(){
  const ref = useRef(null);
  useEffect(() => {
    // off1 / off2 are the cleanup functions returned by the two scenes; `gone` guards against unmounting while scripts load
    let off1, off2, gone = false;
    loadAll().then(() => {
      if (gone || !ref.current) return;
      const problem = ref.current.querySelector("#problem"), why = ref.current.querySelector("#why");
      // the Why scene starts from the label tag that the Problem scene ends on
      off1 = window.initCheckoProblem(problem);
      off2 = window.initCheckoWhy(why, { from: problem.querySelector('[data-ckp="tag"]') });
    }).catch(e => console.error(e));
    return () => { gone = true; off2 && off2(); off1 && off1(); };
  }, []);
  return (
    <div className="ckwrap" ref={ref}>
    <section className="ckd" id="why">
      <div className="pin">
    
        {/* Part 1: the problem (counters + label that stops the fakes) */}
        <section className="ckp" id="problem">
          <div className="txt">
            <div>
              <h2>Counterfeiting is costing you <span className="g">more than you think.</span></h2>
            </div>
          </div>
          <div className="pn" data-ckp="pn">
            <canvas className="fx" data-ckp="fx" aria-hidden="true" />
            <div className="dn">
              <div className="slot" data-ckp="slot"></div>
              {/* the counter (number first, then its label) and the body text beside it; they move together when the label flies away */}
              <div className="cc" data-ckp="card">
                <div className="card">
                  <div className="st loss"><div className="n" data-ckp="count">$0</div><div className="lbl"><i></i><span>Lost to fakes worldwide since you opened this page</span></div></div>
                  <div className="st safe"><div className="n" data-ckp="rec">$0</div><div className="lbl"><i></i><span>Protected from fakes<br />with Checko</span></div></div>
                </div>
                <p className="sub">When conventional anti-counterfeiting technology can be bypassed, your brand continues to lose revenue, market share and consumer trust.</p>
              </div>
            </div>
            <div className="tagwrap" data-ckp="tag" tabIndex="0" role="button" aria-pressed="false" aria-label="Checko label: hover or tap to stop the fakes and protect genuine value">
              <div className="tag" data-ckp="tagsvg"></div><div className="glow"></div>
            </div>
            <div className="hint" data-ckp="hint">Hover the label</div>
          </div>
        </section>
    
        {/* Part 2: why Checko (five items side by side; only the Checko label shows real depth) */}
        <div className="wrap">
          <div className="stage" data-ckd="stage">
            <div className="light" data-ckd="light"></div>
            <div className="hud"><span className="chip" data-ckd="chip"><i></i><span data-ckd="view">Front view · they all look real</span></span><span className="chip" data-ckd="deg">Tilt 0°</span></div>
            <div className="view"><div className="row" data-ckd="row">
              <div className="floor"></div>
              <div className="it x"><div className="face"><div className="shadow"></div><div className="art" data-art="holo"></div><div className="edge"></div></div></div>
              <div className="it"><div className="face"><div className="shadow"></div><div className="art" data-art="qrbar"></div><div className="edge"></div></div></div>
              <div className="it me"><div className="face" data-ckd="meface"><div className="shadow"></div><div className="relief" data-ckd="relief"></div><div className="edge"></div></div></div>
              <div className="it"><div className="face"><div className="shadow"></div><div className="art" data-art="seal"></div><div className="edge"></div></div></div>
              <div className="it x"><div className="face"><div className="shadow"></div><div className="art" data-art="ink"></div><div className="edge"></div></div></div>
            </div></div>
          </div>
          <div className="caps">
            <div className="cap x"><div className="n">Hologram</div><svg className="pr" viewBox="0 0 200 28" preserveAspectRatio="none"><path className="tr" d="M0 26 L200 26"/><path stroke="#c2465f" d="M0 26 L200 26"/></svg><div className="v"><span className="a">A shiny foil sticker</span><span className="b">Suppliers can reproduce identical holograms.</span></div></div>
            <div className="cap"><div className="n">QR code &amp; barcode</div><svg className="pr" viewBox="0 0 200 28" preserveAspectRatio="none"><path className="tr" d="M0 26 L200 26"/><path stroke="#c2465f" d="M0 26 L200 26"/></svg><div className="v"><span className="a">Printed codes and serials</span><span className="b">One photograph can reproduce its code. Copied codes can authenticate fakes.</span></div></div>
            <div className="cap me"><div className="n">Checko label</div><svg className="pr" viewBox="0 0 200 28" preserveAspectRatio="none"><path className="tr" d="M0 26 L200 26"/><path data-ckd="meprof" stroke="#8ff0bd" d="M0 26"/></svg><div className="v"><span className="a">A label with a 3D window</span><span className="b">Raised and random. Can&apos;t be copied.</span></div></div>
            <div className="cap"><div className="n">Tamper seal</div><svg className="pr" viewBox="0 0 200 28" preserveAspectRatio="none"><path className="tr" d="M0 26 L200 26"/><path stroke="#c2465f" d="M0 26 L200 26"/></svg><div className="v"><span className="a">A VOID tape seal</span><span className="b">Easily forged, replaced or resealed.</span></div></div>
            {/* TODO: placeholder copy for Invisible ink, to be confirmed */}
            <div className="cap x"><div className="n">Invisible ink</div><svg className="pr" viewBox="0 0 200 28" preserveAspectRatio="none"><path className="tr" d="M0 26 L200 26"/><path stroke="#c2465f" d="M0 26 L200 26"/></svg><div className="v"><span className="a">Hidden print, seen under UV light</span><span className="b">Flat ink. Copied with the same ink.</span></div></div>
          </div>
          <div className="end"><div className="et"><p>A 2D copy can replicate the picture. <span>It can&apos;t replicate the tactile depth of Checko&apos;s 3D pattern.</span></p><p className="es">Feel the difference with your fingertips. Checko&apos;s naturally formed 3D pattern can be physically felt, giving you another way to recognise what a flat 2D reproduction cannot reproduce.</p></div><a href="/how-it-works">Explore the technology <svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8h10M9 4l4 4-4 4"/></svg></a></div>
        </div>
    
      </div>
    </section>
    </div>
  );
}
