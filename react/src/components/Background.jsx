import React, { useEffect, useRef } from "react";
import { reducedMotion, finePointer } from "../hooks/useFx.js";

/* Fixed backdrop: drifting aurora blobs, a twinkling star field that reacts to the pointer,
   and a soft glow that follows the cursor. */
export default function Background() {
  const canvas = useRef(null);
  const glow = useRef(null);

  useEffect(() => {
    const c = canvas.current;
    const ctx = c.getContext("2d");
    let w = 0, h = 0, raf, mx = 0, my = 0, px = 0, py = 0;
    const still = reducedMotion();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let stars = [];

    const resize = () => {
      w = window.innerWidth; h = window.innerHeight;
      c.width = w * dpr; c.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(Math.min(130, (w * h) / 14000));
      stars = Array.from({ length: n }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        z: Math.random() * 0.9 + 0.1,            // depth: far (small) .. near (big)
        r: Math.random() * 1.4 + 0.3,
        t: Math.random() * Math.PI * 2,
        pink: Math.random() < 0.22,
      }));
    };

    const draw = (time) => {
      ctx.clearRect(0, 0, w, h);
      px += (mx - px) * 0.05; py += (my - py) * 0.05;
      for (const s of stars) {
        const tw = 0.55 + 0.45 * Math.sin(time / 900 + s.t);
        const x = (s.x + px * 40 * s.z + w) % w;
        const y = (s.y + py * 28 * s.z + h) % h;
        ctx.beginPath();
        ctx.arc(x, y, s.r * (0.6 + s.z), 0, Math.PI * 2);
        ctx.fillStyle = s.pink ? `rgba(249,168,212,${0.35 + tw * 0.55})` : `rgba(226,214,255,${0.2 + tw * 0.6 * s.z})`;
        ctx.shadowColor = s.pink ? "#F472B6" : "#C4B5FD";
        ctx.shadowBlur = 6 * s.z;
        ctx.fill();
      }
      ctx.shadowBlur = 0;
      if (!still) raf = requestAnimationFrame(draw);
    };

    const onMove = (e) => {
      mx = e.clientX / w - 0.5; my = e.clientY / h - 0.5;
      if (glow.current) glow.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
    };

    resize(); draw(0);
    window.addEventListener("resize", resize);
    if (finePointer()) window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <>
      <div className="bg-stage" aria-hidden="true">
        <div className="aurora a1" /><div className="aurora a2" /><div className="aurora a3" />
        <canvas ref={canvas} />
      </div>
      {finePointer() && <div ref={glow} className="cursor-glow" aria-hidden="true" />}
    </>
  );
}
