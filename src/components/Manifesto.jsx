import { useRef } from "react";
import { gsap, SplitText, useGSAP, reduce } from "../gsap";
import useReveals from "../hooks/useReveals";

export default function Manifesto({ ready }) {
  const root = useRef(null);
  const h2 = useRef(null);
  useReveals(root, ready);

  // Words light up as you scroll; a hand-drawn underline finishes the last word.
  useGSAP(
    () => {
      if (!ready || reduce) return;
      const mf = SplitText.create(h2.current, { type: "words" });
      gsap.fromTo(
        mf.words,
        { opacity: 0.18 },
        {
          opacity: 1,
          stagger: 0.12,
          ease: "none",
          scrollTrigger: {
            trigger: h2.current,
            start: "top 75%",
            end: "bottom 50%",
            scrub: 0.5,
          },
        },
      );
      const last = mf.words[mf.words.length - 1];
      last.style.position = "relative";
      last.insertAdjacentHTML(
        "beforeend",
        '<svg class="uline" viewBox="0 0 200 14" preserveAspectRatio="none" aria-hidden="true"><path d="M3 9C50 3 120 3 197 6" fill="none" stroke="#ff4f1f" stroke-width="7" stroke-linecap="round"/></svg>',
      );
      gsap.fromTo(
        last.querySelector(".uline path"),
        { strokeDasharray: 210, strokeDashoffset: 210 },
        {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: {
            trigger: h2.current,
            start: "bottom 70%",
            end: "bottom 45%",
            scrub: true,
          },
        },
      );
    },
    { scope: root, dependencies: [ready], revertOnUpdate: true },
  );

  return (
    <section className="mf" id="why" ref={root}>
      <h2 className="mfh display" ref={h2}>
        <span className="ln">Nuestra experiencia en el</span>
        <span className="ln">
          <mark>DevFest Bogotá</mark>
        </span>
        <span className="ln">lo que aprendimos como</span>
        <span className="ln">aprendices ADSO.</span>
      </h2>
      <p className="mfp rv">
        Conocimientos, tecnologías e ideas que descubrimos y conectamos con
        nuestra formación en desarrollo de software.
      </p>
    </section>
  );
}
