import { useRef } from "react";
import { gsap, useGSAP, reduce } from "../gsap";
import { ribbonChunk } from "../content";

const N = 3;

export default function Ribbons({ ready }) {
  const tT = useRef(null);
  const tL = useRef(null);

  // Crossing ribbons: text rides the curve via startOffset and loops seamlessly.
  useGSAP(
    () => {
      if (!ready) return;
      [
        [tL, -1, 88],
        [tT, 1, 70],
      ].forEach(([ref, dir, speed]) => {
        const tp = ref.current;
        tp.textContent = ribbonChunk.repeat(N);
        if (reduce) return;
        const period = tp.getComputedTextLength() / N;
        const o = { v: dir < 0 ? 0 : -period };
        tp.setAttribute("startOffset", o.v);
        gsap.to(o, {
          v: dir < 0 ? -period : 0,
          duration: period / speed,
          ease: "none",
          repeat: -1,
          onUpdate: () => tp.setAttribute("startOffset", o.v),
        });
      });
    },
    { dependencies: [ready], revertOnUpdate: true },
  );

  return (
    <div className="ribbons" id="band">
      <svg viewBox="0 -120 1600 680" aria-hidden="true">
        <defs>
          <path id="pT" d="M-100 60C250 80 560 125 800 105S1250 55 1700 -40" />
          <path id="pL" d="M-100 135C300 125 560 55 800 80S1300 100 1700 240" />
        </defs>
        <use href="#pT" stroke="#121110" strokeWidth="122" fill="none" />
        <use href="#pT" stroke="#ff4f1f" strokeWidth="114" fill="none" />
        <text fill="#121110">
          <textPath href="#pT" ref={tT} />
        </text>
        <use href="#pL" stroke="#121110" strokeWidth="122" fill="none" />
        <use href="#pL" stroke="#c8f53c" strokeWidth="114" fill="none" />
        <text fill="#0e3a22">
          <textPath href="#pL" ref={tL} />
        </text>
      </svg>
      <span className="tag mono">(01) Bienvenidos al DevFest</span>
    </div>
  );
}
