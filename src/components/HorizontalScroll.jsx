import { useRef } from "react";
import { gsap, useGSAP, reduce } from "../gsap";
import { horizontalQuery } from "../content";

export default function HorizontalScroll({ ready }) {
  const root = useRef(null);
  const track = useRef(null);
  const sbar = useRef(null);
  const qtxt = useRef(null);

  useGSAP(
    () => {
      if (!ready || reduce) return;
      const q = gsap.utils.selector(root);
      const total = () => track.current.scrollWidth - innerWidth;

      // Pinned horizontal scroll.
      const hT = gsap.to(track.current, {
        x: () => -total(),
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          pin: true,
          scrub: 0.6,
          end: () => "+=" + total(),
          invalidateOnRefresh: true,
        },
      });

      // Extras: phone feed scrolls, items drift at their own speed, the search bar types itself.
      const hs = {
        trigger: root.current,
        start: "top top",
        end: () => "+=" + total(),
        scrub: true,
        invalidateOnRefresh: true,
      };
      gsap.to(q(".feed"), { yPercent: -52, ease: "none", scrollTrigger: hs });
      q("[data-p]").forEach((el) => {
        gsap.to(el, {
          x: () => -total() * (+el.dataset.p - 1) * 0.35,
          ease: "none",
          scrollTrigger: hs,
        });
      });

      const qEl = qtxt.current,
        qo = { n: 0 };
      qEl.textContent = "";
      gsap.to(qo, {
        n: horizontalQuery.length,
        ease: "none",
        onUpdate() {
          qEl.textContent = horizontalQuery.slice(0, Math.round(qo.n));
        },
        scrollTrigger: {
          trigger: sbar.current,
          containerAnimation: hT,
          start: "left 85%",
          end: "left 20%",
          scrub: true,
        },
      });
      return () => {
        qEl.textContent = horizontalQuery;
      };
    },
    { scope: root, dependencies: [ready], revertOnUpdate: true },
  );

  return (
    <section className="hs" id="hook" ref={root}>
      <span className="tag mono">(03) Nuestra experiencia</span>
      <div className="hv" ref={track}>
        <b className="display hw">Observa</b>
        <div className="pw" data-p="1.25">
          <div className="phone">
            <i className="notch" />
            <div className="screen">
              <div className="feed">
                <div className="c1 display">Hoy: IA</div>
                <div className="c2">
                  <u />
                  <u />
                </div>
                <div className="c3 display">Nuevo: Cloud</div>
                <div className="c2">
                  <u />
                  <u />
                </div>
                <div className="c4" />
                <div className="c1 display">Mañana: Web</div>
              </div>
            </div>
          </div>
          <div className="heart" data-p="1.7">
            ♥
          </div>
        </div>
        <b className="display hw">Aprende</b>
        <div className="sbar" data-p="1.1" ref={sbar}>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="#2e3bff"
            strokeWidth="3"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <circle cx="10" cy="10" r="7" />
            <path d="M15.5 15.5L21 21" />
          </svg>
          <span className="mono">
            <span ref={qtxt}>{horizontalQuery}</span>
            <i className="qc" />
          </span>
          <div className="plus">
            +1
            <br />
            idea
          </div>
        </div>
        <div className="ew">
          <b className="display hw">Conecta.</b>
          <div className="hand note2">
            <svg
              width="90"
              height="50"
              viewBox="0 0 90 50"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M3 40C30 48 60 38 84 8M84 8l-14 3M84 8l1 14" />
            </svg>
            <span>
              las mejores ideas empiezan
              <br />
              con una buena pregunta.
            </span>
          </div>
        </div>
        <div className="sf">
          <p>
            Del conocimiento
            <br />
            al código.
          </p>
          <svg viewBox="0 0 100 100" aria-hidden="true">
            <path
              d="M50 0C54 34 66 46 100 50 66 54 54 66 50 100 46 66 34 54 0 50 34 46 46 34 50 0Z"
              fill="currentColor"
            />
          </svg>
          <div className="ctr">
            Nivel
            <br />
            &uarr;
          </div>
        </div>
      </div>
    </section>
  );
}
