"use client";
import { useEffect, useRef } from "react";
import "./solutions-viz.css";

// kind: "auth" | "engage" | "trace" | "insights". on: the same flag the old visuals received.
// solutions-viz.js sets up window.mountCheckoSolution as soon as it loads, so it is loaded in the browser only
// (importing it at the top would run it during server rendering, where there is no window).
export default function SolutionViz({ kind, on }) {
  const host = useRef(null);
  const viz = useRef(null);
  const onRef = useRef(on);
  onRef.current = on;
  useEffect(() => {
    let gone = false;
    import("./solutions-viz.js").then(() => {
      if (gone || !host.current) return;
      viz.current = window.mountCheckoSolution(host.current, kind);
      if (onRef.current) viz.current.play();
    });
    return () => { gone = true; viz.current?.destroy(); viz.current = null; };
  }, [kind]);
  useEffect(() => {
    if (on) viz.current?.play();
    else viz.current?.pause();
  }, [on, kind]);
  return <div className="sv-host" ref={host} />;
}
