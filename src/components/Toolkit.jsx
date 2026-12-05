import { useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP, reduce } from "../gsap";
import useReveals from "../hooks/useReveals";
import { toolkit } from "../content";

const pad = (n) => String(n + 1).padStart(2, "0");

export default function Toolkit({ ready }) {
  const root = useRef(null);
  const list = useRef(null);
  const title = useRef(null);
  const [active, setActive] = useState(0);
  useReveals(root, ready);

  useGSAP(
    () => {
      if (!ready || reduce) return;
      // Vertical title rises into the sticky column as the section arrives.
      gsap.fromTo(
        title.current,
        { y: () => innerHeight * 0.95 },
        {
          y: 0,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top bottom",
            end: "top top",
            scrub: true,
            invalidateOnRefresh: true,
          },
        },
      );
      // One row is always open, so the list height is constant: scroll progress picks the open row.
      ScrollTrigger.create({
        trigger: list.current,
        start: "top 60%",
        end: "bottom 75%",
        onUpdate: (self) =>
          setActive(
            Math.max(
              0,
              Math.min(
                toolkit.length - 1,
                Math.floor(self.progress * toolkit.length),
              ),
            ),
          ),
      });
    },
    { scope: root, dependencies: [ready], revertOnUpdate: true },
  );

  return (
    <section className="tk" id="toolkit" ref={root}>
      <div className="tk-side">
        <h2 className="tk-title display" ref={title}>
          <span>El kit</span> <em>completo</em>
        </h2>
      </div>
      <div className="tk-main">
        <header className="tk-head">
          <span className="tag mono rv">(04) Aprendizajes</span>
          <p className="rv">
            Las tecnologías y herramientas que descubrimos en el DevFest Bogotá,
            y cómo se conectan con nuestra formación en desarrollo de software.
          </p>
        </header>
        <div className="tk-list" ref={list}>
          {toolkit.map(([t, text, chips, bg, fg, label, topic], i) => (
            <div
              className={"tk-row" + (active === i ? " on" : "")}
              key={t}
              style={{ background: bg, color: fg }}
            >
              <button
                type="button"
                className="tk-h"
                aria-expanded={active === i}
                onClick={() => setActive(i)}
              >
                <span className="mono tk-n">
                  {pad(i)} / {label}
                </span>
                <span className="display tk-t">{t}</span>
                <span className="tk-ic" aria-hidden="true">
                  <i />
                  <i />
                </span>
              </button>
              <div className="tk-body">
                <div className="tk-in">
                  <div className="tk-tx">
                    {topic && <b className="mono tk-topic">{topic}</b>}
                    <p>{text}</p>
                  </div>
                  <ul>
                    {chips.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
