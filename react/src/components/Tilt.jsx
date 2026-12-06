import React, { useRef } from "react";
import { finePointer, reducedMotion } from "../hooks/useFx.js";

/* 3D tilt on hover with a moving glare. Touch devices get a plain card. */
export default function Tilt({ children, className = "", max = 9 }) {
  const ref = useRef(null);
  const on = typeof window !== "undefined" && finePointer() && !reducedMotion();

  const move = (e) => {
    if (!on) return;
    const el = ref.current, r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
    el.classList.add("is-moving");
    el.style.transform = `rotateX(${(0.5 - py) * max * 2}deg) rotateY(${(px - 0.5) * max * 2}deg) scale3d(1.02,1.02,1.02)`;
    el.style.setProperty("--gx", `${px * 100}%`);
    el.style.setProperty("--gy", `${py * 100}%`);
  };
  const leave = () => {
    const el = ref.current;
    el.classList.remove("is-moving");
    el.style.transform = "";
  };

  return (
    <div className="tilt-wrap">
      <div ref={ref} onMouseMove={move} onMouseLeave={leave} className={`tilt ${className}`}>
        {children}
        <span className="glare" aria-hidden="true" />
      </div>
    </div>
  );
}
