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

/** Home page "problem" + "why Checko" scene: the leak, then the label comparison, animated by the scripts above. */
export default function CheckoProblemWhy(){
  const ref = useRef(null);
  useEffect(() => {
    // off1 / off2 are the cleanup functions returned by the two scenes; `gone` guards against unmounting while scripts load
    let off1, off2, gone = false;
    loadAll().then(() => {
      if (gone || !ref.current) return;
      const problem = ref.current.querySelector("#problem"), why = ref.current.querySelector("#why");
      // the comparison starts from the label that the leak scene ends on
      off1 = window.initCheckoProblem(problem);
      off2 = window.initCheckoWhy(why, { from: problem.querySelector('[data-ckl="tag"]') });
    }).catch(e => console.error(e));
    return () => { gone = true; off2 && off2(); off1 && off1(); };
  }, []);
  return (
    <div className="ckx" ref={ref}>
      {/* Part 1: the leak (globe, counter and the label that stops it) */}
      <section className="ckl" id="problem">
        <div className="ckl-head">
          <h2>Counterfeiting is costing you <span className="g">more than you think.</span></h2>
        </div>
        <div className="ckl-scene" data-ckl="scene">
          <canvas className="ckl-fx" data-ckl="fx" aria-hidden="true" />
          <div className="ckl-info">
            <div className="ckl-slot" data-ckl="slot" />
            <div className="ckl-count">
              <div className="ckl-st loss">
                <div className="n" data-ckl="count">−$0</div>
                <div className="lbl"><i></i><span>Lost to fakes worldwide since you opened this page</span></div>
              </div>
              <div className="ckl-st safe">
                <div className="n" data-ckl="rec">$0</div>
                <div className="lbl"><i></i><span>Protected from fakes with Checko</span></div>
              </div>
            </div>
            <p className="ckl-sub">When conventional anti-counterfeiting technology can be bypassed, your brand continues to lose revenue, market share and consumer trust.</p>
          </div>
          <div className="ckl-tag" data-ckl="tag" tabIndex="0" role="button" aria-pressed="false" aria-label="Checko label: hover or tap to stop the leak"><div className="ckl-tagin" data-ckl="tagin" /></div>
          <div className="ckl-hint" data-ckl="hint">Hover the label</div>
        </div>
      </section>
    
      {/* Part 2: the comparison (one column per technology; only the Checko label shows real depth) */}
      <section className="ckc" id="why">
        <div className="ckc-panel" data-ckc="panel">
          <div className="ckc-cols">
            <article className="ckc-col">
              <div className="ckc-obj"><div className="ckc-face"><div className="sh" /><div className="art" data-art="holo" /></div></div>
              <div className="ckc-cap">
                <h3>Hologram</h3>
                <svg className="pr" viewBox="0 0 200 28" preserveAspectRatio="none" aria-hidden="true"><path className="tr" d="M0 26 L200 26" /><path className="ln" d="M0 26 L200 26" /></svg>
                <p className="v"><span className="a">A shiny foil sticker</span><span className="b">Suppliers can reproduce identical holograms.</span></p>
              </div>
            </article>
            <article className="ckc-col">
              <div className="ckc-obj"><div className="ckc-face"><div className="sh" /><div className="art" data-art="qrbar" /></div></div>
              <div className="ckc-cap">
                <h3>QR code &amp; barcode</h3>
                <svg className="pr" viewBox="0 0 200 28" preserveAspectRatio="none" aria-hidden="true"><path className="tr" d="M0 26 L200 26" /><path className="ln" d="M0 26 L200 26" /></svg>
                <p className="v"><span className="a">Printed codes and serials</span><span className="b">One photograph can reproduce its code. Copied codes can authenticate fakes.</span></p>
              </div>
            </article>
            <article className="ckc-col me">
              <div className="ckc-obj"><div className="ckc-ghost" /><div className="ckc-face" data-ckc="meface"><div className="sh" /><div className="relief" data-ckc="relief" /></div></div>
              <div className="ckc-cap">
                <h3>Checko label</h3>
                <svg className="pr" viewBox="0 0 200 28" preserveAspectRatio="none" aria-hidden="true"><path className="tr" d="M0 26 L200 26" /><path className="ln" data-ckc="meprof" d="M0 26 L200 26" /></svg>
                <p className="v"><span className="a">A label with a 3D window</span><span className="b">Raised and random. Can&apos;t be copied.</span></p>
              </div>
            </article>
            <article className="ckc-col">
              <div className="ckc-obj"><div className="ckc-face"><div className="sh" /><div className="art" data-art="seal" /></div></div>
              <div className="ckc-cap">
                <h3>Tamper seal</h3>
                <svg className="pr" viewBox="0 0 200 28" preserveAspectRatio="none" aria-hidden="true"><path className="tr" d="M0 26 L200 26" /><path className="ln" d="M0 26 L200 26" /></svg>
                <p className="v"><span className="a">A VOID tape seal</span><span className="b">Easily forged, replaced or resealed.</span></p>
              </div>
            </article>
            <article className="ckc-col">
              <div className="ckc-obj"><div className="ckc-face"><div className="sh" /><div className="art" data-art="ink" /></div></div>
              <div className="ckc-cap">
                <h3>Invisible ink</h3>{/* TODO: placeholder copy for Invisible ink, to be confirmed */}
                <svg className="pr" viewBox="0 0 200 28" preserveAspectRatio="none" aria-hidden="true"><path className="tr" d="M0 26 L200 26" /><path className="ln" d="M0 26 L200 26" /></svg>
                <p className="v"><span className="a">Hidden print, seen under UV light</span><span className="b">Flat ink. Copied with the same ink.</span></p>
              </div>
            </article>
          </div>
          <div className="ckc-foot">
            <div>
              <p className="t">A 2D copy can replicate the picture. <span>It can&apos;t replicate the tactile depth of Checko&apos;s 3D pattern.</span></p>
              <p className="s">Feel the difference with your fingertips. Checko&apos;s naturally formed 3D pattern can be physically felt, giving you another way to recognise what a flat 2D reproduction cannot reproduce.</p>
            </div>
            <a href="/how-it-works">Explore the technology <svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8h10M9 4l4 4-4 4" /></svg></a>
          </div>
        </div>
      </section>
    </div>
  );
}
