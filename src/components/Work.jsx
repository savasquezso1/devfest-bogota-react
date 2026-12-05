import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { gsap, ScrollTrigger, useGSAP, reduce } from "../gsap";
import { work } from "../content";

const N = work.length;
const pad = (n) => String(n).padStart(2, "0");

function Card({ w, i, onOpen }) {
  return (
    <button
      type="button"
      className="wc"
      onClick={() => onOpen(i)}
      aria-label={`${w.name}: ${w.talk}`}
    >
      <img
        src={w.img}
        alt={`${w.name} · ${w.talk}`}
        draggable="false"
        decoding="async"
      />
    </button>
  );
}

export default function Work({ ready }) {
  const root = useRef(null);
  const ring = useRef(null);
  const cnt = useRef(null);
  const bar = useRef(null);
  const pName = useRef(null);
  const pSub = useRef(null);
  const pThumb = useRef(null);
  const [open, setOpen] = useState(null);
  const cur = useRef(0);
  const openCard = (i) => setOpen(i);

  // Cards sit on a helix around a vertical axis; scrolling advances the "current" position p (0..N-1).
  useGSAP(
    () => {
      const cards = [...ring.current.children];
      const place = (p) => {
        const r = Math.min(innerWidth * 0.36, 700),
          dy = Math.max(100, innerHeight * 0.155);
        cards.forEach((el, i) => {
          const d = i - p,
            th = d * 40,
            c = Math.max(-78, Math.min(78, th)),
            ad = Math.abs(d);
          const o =
            ad <= 1
              ? 1 - ad * 0.06
              : Math.max(0.07, 0.94 * Math.exp(-(ad - 1) * 0.8));
          el.style.transform = `translate(-50%,-50%) translate3d(0,${d * dy}px,0) translateZ(${-r}px) rotateY(${th}deg) translateZ(${r}px) rotateY(${c - th}deg) rotateZ(-3deg)`;
          el.style.opacity = o.toFixed(3);
          el.style.pointerEvents = ad < 2.2 ? "auto" : "none";
          el.style.zIndex = String(100 - Math.round(ad * 10));
        });
        const idx = Math.max(0, Math.min(N - 1, Math.round(p)));
        bar.current.style.width = (p / (N - 1)) * 100 + "%";
        if (idx !== cur.current) {
          cur.current = idx;
          const w = work[idx];
          cnt.current.textContent = pad(idx + 1);
          pName.current.textContent = w.name;
          pSub.current.textContent = w.talk;
          pThumb.current.style.backgroundImage = `url(${w.img})`;
        }
      };
      const prog = { p: 0 };
      place(0);
      if (!ready || reduce) return;
      gsap.to(prog, {
        p: N - 1,
        ease: "none",
        onUpdate: () => place(prog.p),
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: () => "+=" + innerHeight * 0.5 * (N - 1),
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      });
      const re = () => place(prog.p);
      ScrollTrigger.addEventListener("refresh", re);
      return () => ScrollTrigger.removeEventListener("refresh", re);
    },
    { scope: root, dependencies: [ready], revertOnUpdate: true },
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (e) => e.key === "Escape" && setOpen(null);
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);

  const item = open === null ? null : work[open];
  const layer = (
    <>
      <div
        className={"sp-veil" + (item ? " on" : "")}
        onClick={() => setOpen(null)}
      />
      <aside
        className={"sp-drawer" + (item ? " on" : "")}
        data-lenis-prevent="true"
        aria-hidden={!item}
      >
        <button
          type="button"
          className="mono sp-x"
          onClick={() => setOpen(null)}
        >
          Cerrar (esc)
        </button>
        {item && (
          <>
            <img
              className="sp-photo"
              src={item.img}
              alt={`${item.name} · ${item.talk}`}
            />
            <div className="sp-info">
              <span className="tag mono">{item.type} · 28 nov 2026</span>
              <h3 className="display">{item.name}</h3>
              <b className="sp-org mono">{item.org}</b>
              <p>{item.talk}</p>
              <small className="mono sp-loc">
                Universidad de La Sabana, Chía
              </small>
              <a className="sb" href="#toolkit" onClick={() => setOpen(null)}>
                <i>→</i>
                <span>Ver lo que aprendimos</span>
              </a>
            </div>
          </>
        )}
      </aside>
    </>
  );
  return (
    <>
      <section className="sp" id="work" ref={root}>
        <div className="sp-stage">
          <div className="sp-ring" ref={ring}>
            {work.map((w, i) => (
              <Card key={w.img} w={w} i={i} onOpen={openCard} />
            ))}
          </div>
        </div>

        <div className="sp-title">
          <span className="tag mono">Speakers · DevFest Bogotá 2026</span>
          <h2 className="display">
            Las voces detrás<span className="se">de cada charla.</span>
          </h2>
        </div>

        <div className="sp-count mono">
          <span ref={cnt}>01</span> / {pad(N)} · Scroll para girar
          <div className="sp-bar">
            <i ref={bar} />
          </div>
        </div>

        <button
          type="button"
          className="sp-pill"
          onClick={() => setOpen(cur.current)}
        >
          <span
            className="thumb"
            ref={pThumb}
            style={{ backgroundImage: `url(${work[0].img})` }}
          />
          <span className="txt">
            <b ref={pName}>{work[0].name}</b>
            <small ref={pSub}>{work[0].talk}</small>
          </span>
          <span className="plus">+</span>
        </button>

        <div className="sp-seal">
          <svg viewBox="0 0 160 160" aria-hidden="true">
            <defs>
              <path
                id="spp"
                d="M80 80m-60 0a60 60 0 1 1 120 0a60 60 0 1 1-120 0"
              />
            </defs>
            <text>
              <textPath href="#spp">CLIC EN LA CARD · VE LA CHARLA · </textPath>
            </text>
          </svg>
          <span>✦</span>
        </div>
      </section>
      {createPortal(layer, document.body)}
    </>
  );
}
