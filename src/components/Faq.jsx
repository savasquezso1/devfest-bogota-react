import { useRef } from "react";
import { gsap, useGSAP, reduce } from "../gsap";
import useReveals from "../hooks/useReveals";
import { faq } from "../content";

export default function Faq({ ready }) {
  const root = useRef(null);
  useReveals(root, ready);

  // Rows rise in pairs as the grid scrolls into view.
  useGSAP(
    () => {
      if (!ready || reduce) return;
      const q = gsap.utils.selector(root);
      q(".fq-item").forEach((el, i) => {
        gsap.from(el, {
          autoAlpha: 0,
          y: 50,
          duration: 0.9,
          ease: "expo.out",
          delay: (i % 2) * 0.1,
          scrollTrigger: { trigger: el, start: "top 92%" },
        });
      });
      gsap.from(q(".fq-line"), {
        scaleX: 0,
        transformOrigin: "0 50%",
        duration: 1.2,
        ease: "expo.out",
        stagger: 0.05,
        scrollTrigger: { trigger: q(".fq-grid")[0], start: "top 85%" },
      });
    },
    { scope: root, dependencies: [ready], revertOnUpdate: true },
  );

  return (
    <section className="fq" id="faq" ref={root}>
      <div className="fq-head">
        <span className="tag mono rv">(06) FAQ</span>
        <h2 className="display rl">
          Las preguntas
          <br />
          que planteamos.
        </h2>
      </div>
      <div className="fq-grid">
        {faq.map(([question, answer, tags], i) => (
          <div className="fq-item" key={question}>
            <i className="fq-line" />
            <span className="mono fq-n">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="display">{question}</h3>
            <p>{answer}</p>
            <ul className="fq-tags">
              {tags.map((t) => (
                <li key={t} className="mono">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <button
        type="button"
        className="mono fq-top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        [ Volver arriba ]
      </button>
    </section>
  );
}
