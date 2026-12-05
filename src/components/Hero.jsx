import { useEffect, useRef } from "react";
import {
  gsap,
  ScrollTrigger,
  Draggable,
  SplitText,
  useGSAP,
  reduce,
} from "../gsap";
import { typedWords } from "../content";

function Typed({ words }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (reduce) {
      el.textContent = words[0];
      return;
    }
    let w = 0,
      i = 0,
      del = false,
      t;
    el.textContent = "";
    const tick = () => {
      const s = words[w];
      if (del) {
        i--;
        el.textContent = s.slice(0, i);
        if (!i) {
          del = false;
          w = (w + 1) % words.length;
          t = setTimeout(tick, 280);
          return;
        }
        t = setTimeout(tick, 35);
        return;
      }
      i++;
      el.textContent = s.slice(0, i);
      if (i === s.length) {
        del = true;
        t = setTimeout(tick, 1500);
        return;
      }
      t = setTimeout(tick, 70 + 50 * Math.random());
    };
    tick();
    return () => clearTimeout(t);
  }, [words]);
  return <span ref={ref} />;
}

// Partner logo: uses /brand/<file> when it exists, otherwise falls back to the partner's name as text.
function Partner({ file, name, className }) {
  const ref = useRef(null);
  return (
    <span className={"pt " + (className || "")}>
      <img
        ref={ref}
        src={"brand/" + file}
        alt={name}
        onError={(e) => {
          e.currentTarget.style.display = "none";
          e.currentTarget.nextSibling.style.display = "inline";
        }}
      />
      <b style={{ display: "none" }}>{name}</b>
    </span>
  );
}

function Mark() {
  return (
    <svg
      viewBox="0 0 100 100"
      aria-hidden="true"
      fill="none"
      strokeWidth="17"
      strokeLinecap="round"
    >
      <path d="M68 12L50 29" stroke="#ea4335" />
      <path d="M45 34L28 50" stroke="#4285f4" />
      <path d="M28 50l17 17" stroke="#34a853" />
      <path d="M50 72l18 17" stroke="#fbbc05" />
    </svg>
  );
}

const ICON = {
  dev: <span className="mono">{"</>"}</span>,
  cloud: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="#121110"
      strokeWidth="2"
      strokeLinejoin="round"
    >
      <path d="M7 18a4 4 0 0 1-.5-8A6 6 0 0 1 18 9.5 4.3 4.3 0 0 1 17.5 18z" />
    </svg>
  ),
  ai: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="#121110"
      strokeWidth="2"
      strokeLinejoin="round"
    >
      <path d="M10 4l1.6 5.4L17 11l-5.4 1.6L10 18l-1.6-5.4L3 11l5.4-1.6zM18 3l.8 2.2L21 6l-2.2.8L18 9l-.8-2.2L15 6l2.2-.8z" />
    </svg>
  ),
  android: (
    <svg viewBox="0 0 24 24" fill="#121110">
      <path
        d="M6 18a1 1 0 0 0 1 1h1v3h2v-3h4v3h2v-3h1a1 1 0 0 0 1-1V9H6zM3.5 9v7h2V9zm15 0v7h2V9zM7 7.5A5 5 0 0 1 17 7.5zM9 4l-1.2-2M15 4l1.2-2"
        stroke="#121110"
        strokeWidth="1"
      />
    </svg>
  ),
  web: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="#121110"
      strokeWidth="2"
      strokeLinejoin="round"
    >
      <rect x="6" y="2.5" width="12" height="19" rx="2.5" />
      <path d="M10 6h4" />
    </svg>
  ),
  people: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="#121110"
      strokeWidth="2"
      strokeLinecap="round"
    >
      <circle cx="9" cy="8" r="3" />
      <circle cx="17" cy="9" r="2.4" />
      <path d="M3 20c0-3.5 2.7-6 6-6s6 2.5 6 6M15.5 14.4c3 0 5.5 1.9 5.5 5" />
    </svg>
  ),
};
const PILLS = [
  ["dev", "Desarrollo", "#d9c8ff", -6],
  ["cloud", "Cloud", "#ffd84a", 3],
  ["ai", "IA", "#ff8fcf", -4],
  ["android", "Android", "#c8f53c", 5],
  ["web", "Web", "#9bb3ff", -5],
  ["people", "Comunidad", "#d9c8ff", 3],
];

export default function Hero({ ready }) {
  const root = useRef(null);
  useGSAP(
    () => {
      if (!ready) return;
      const hero = root.current;
      const q = gsap.utils.selector(hero);
      const stickers = q(".sticker");

      // Draggable stickers with inertia, lift on press, elastic settle on release.
      let z = 30;
      stickers.forEach((s) => {
        Draggable.create(s, {
          type: "x,y",
          inertia: true,
          bounds: hero,
          minimumMovement: 2,
          dragClickables: true,
          onPress() {
            s.parentNode.style.zIndex = ++z;
            gsap.to(s, {
              scale: 1.08,
              rotate: "+=4",
              duration: 0.25,
              ease: "back.out(3)",
            });
            s.style.filter = "drop-shadow(0 22px 22px rgba(18,17,16,.28))";
            s.style.cursor = "grabbing";
          },
          onRelease() {
            gsap.to(s, {
              scale: 1,
              duration: 0.5,
              ease: "elastic.out(1.2, 0.4)",
            });
            s.style.filter = "";
            s.style.cursor = "grab";
          },
        });
      });
      if (reduce) {
        stickers.forEach((s) => gsap.set(s, { rotate: +s.dataset.rot }));
        return;
      }

      // Headline: split into masked chars that rise in.
      const split = SplitText.create(q(".word"), {
        type: "chars",
        mask: "chars",
        charsClass: "hchar",
      });
      gsap.set(split.chars, { yPercent: 115, rotate: 6 });
      gsap.set(q(".tile"), { scale: 0, rotate: -25 });
      gsap.set(q(".sky"), { yPercent: 40, autoAlpha: 0 });
      gsap.set(stickers, {
        scale: 0,
        rotate: () => gsap.utils.random(-50, 50),
      });
      gsap.set(q(".fade"), { autoAlpha: 0, y: 26 });

      gsap
        .timeline({ delay: 0.4 })
        .to(split.chars, {
          yPercent: 0,
          rotate: 0,
          duration: 1.15,
          stagger: { each: 0.028, from: "start" },
          ease: "expo.out",
        })
        .to(
          q(".tile"),
          { scale: 1, rotate: -4, duration: 1, ease: "back.out(2)" },
          0.35,
        )
        .to(
          q(".fade"),
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.9,
            stagger: 0.07,
            ease: "expo.out",
          },
          0.55,
        )
        .to(
          stickers,
          {
            scale: 1,
            rotate: (i, t) => +t.dataset.rot,
            duration: 0.9,
            stagger: 0.09,
            ease: "back.out(2.4)",
          },
          0.8,
        )
        .to(
          q(".sky"),
          { yPercent: 0, autoAlpha: 1, duration: 1.2, ease: "expo.out" },
          0.9,
        )
        .fromTo(
          q(".draw"),
          { strokeDasharray: 400, strokeDashoffset: 400 },
          { strokeDashoffset: 0, duration: 1.1, ease: "power2.inOut" },
          1.6,
        );

      // Hand-drawn jitter on "waves." (stepped), paused when the hero is off-screen.
      const jit = gsap.to(q(".wave .hchar"), {
        y: () => gsap.utils.random(-5, 5),
        rotate: () => gsap.utils.random(-4, 4),
        duration: 0.09,
        ease: "steps(1)",
        repeat: -1,
        repeatRefresh: true,
        delay: 1.8,
      });
      ScrollTrigger.create({
        trigger: hero,
        start: "top bottom",
        end: "bottom top",
        onToggle: (s) => (s.isActive ? jit.resume() : jit.pause()),
      });

      gsap.to(q(".fpill"), {
        y: -6,
        duration: 1.6,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
        stagger: { each: 0.25, from: "random" },
      });
      gsap.to(q(".spark"), {
        scale: 1.18,
        transformOrigin: "50% 50%",
        duration: 0.5,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
        stagger: 0.12,
      });

      // Scroll scrub: lines drift apart, tile spins, each sticker parallaxes by data-speed.
      const st = {
        trigger: hero,
        start: "top top",
        end: "bottom top",
        scrub: true,
      };
      gsap.to(q(".line.one"), { xPercent: 9, ease: "none", scrollTrigger: st });
      gsap.to(q(".line.two"), {
        xPercent: -11,
        ease: "none",
        scrollTrigger: st,
      });
      gsap.to(q(".tile"), { rotate: 18, ease: "none", scrollTrigger: st });
      q(".pos").forEach((p) =>
        gsap.to(p, {
          y: -180 * (+p.dataset.speed || 1),
          ease: "none",
          scrollTrigger: st,
        }),
      );
    },
    { scope: root, dependencies: [ready], revertOnUpdate: true },
  );

  return (
    <section className="hero dfx" id="hero" ref={root}>
      <div className="meta mono fade">
        <span>(01) Comunidad de desarrolladores</span>
        <span>Tecnología / Comunidad / Aprendizaje</span>
      </div>

      <div className="partners fade">
        <Partner
          file="google-developers.png"
          name="Google Developers"
          className="pt-gd"
        />
        <i />
        <Partner file="sena.png" name="SENA" className="pt-sn" />
        <i />
        <Partner
          file="sabana.png"
          name="Universidad de La Sabana"
          className="pt-sa"
        />
      </div>

      <p className="typed mono fade">
        <b>hello</b> <i>{"{{ "}</i>
        <Typed words={typedWords} />
        <span className="caret" />
        <i>{" }}"}</i>
      </p>

      <h1 className="display" aria-label="DevFest Bogotá.">
        <span className="line one" aria-hidden="true">
          <span className="tile">
            <Mark />
          </span>
          <span className="word">DevFest</span>
        </span>
        <span className="line two" aria-hidden="true">
          <span className="word wave">Bogotá.</span>
        </span>
      </h1>
      <svg className="under" viewBox="0 0 400 40" aria-hidden="true">
        <path
          className="draw"
          d="M4 30C60 8 120 22 190 16 260 10 300 20 396 6"
          fill="none"
          stroke="#ffd21f"
          strokeWidth="8"
          strokeLinecap="round"
        />
      </svg>
      <svg className="speed sl" viewBox="0 0 60 80" aria-hidden="true">
        <g
          className="spark"
          stroke="#7a3cf0"
          strokeWidth="9"
          strokeLinecap="round"
        >
          <path d="M6 14l36 14" />
          <path d="M2 42l40 0" />
          <path d="M10 70l30-16" />
        </g>
      </svg>
      <svg className="speed sr" viewBox="0 0 70 90" aria-hidden="true">
        <g
          className="spark"
          stroke="#ffd21f"
          strokeWidth="9"
          strokeLinecap="round"
        >
          <path d="M10 80l16-34" />
          <path d="M36 60l28-12" />
          <path d="M42 30l26 4" />
        </g>
      </svg>

      <div className="lede fade">
        <p>
          El evento de la comunidad <b>Google Developers</b> en Bogotá, con el
          apoyo del <b>SENA</b> y la <b>Universidad de La Sabana</b>. Charlas,
          talleres, tecnología y networking para desarrolladores.
        </p>
        <a className="sb" href="#contact">
          <i>→</i>
          <span>Regístrate gratis</span>
        </a>
        <a className="sb g" href="#process">
          <i>→</i>
          <span>Ver agenda</span>
        </a>
      </div>

      <div className="skywrap">
        <img className="sky" src="brand/skyline.png" alt="" draggable="false" />
      </div>

      <div className="pos dp1" data-speed="1.2">
        <div className="sticker" data-rot="-24">
          <div className="devtile">
            <span className="tape" />
            <b className="display">
              DEV
              <br />
              FEST
            </b>
            <span className="mono">{"</>"}</span>
          </div>
        </div>
      </div>
      <div className="pos dp2" data-speed="1.5">
        <div className="sticker" data-rot="3">
          <div className="when">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="#121110"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="3.5" y="5" width="17" height="15" rx="3" />
              <path d="M8 3v4M16 3v4M3.5 10h17" />
              <rect x="7.5" y="13" width="3" height="3" fill="#121110" />
            </svg>
            <b className="display">Bogotá</b>
            <b className="display big">2026</b>
          </div>
        </div>
      </div>
      <div className="pos dp3" data-speed="0.9">
        <div className="sticker" data-rot="-3">
          <svg
            className="codeg"
            viewBox="0 0 120 70"
            fill="none"
            stroke="#5a2be0"
            strokeWidth="12"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M30 8L6 35l24 27M90 8l24 27-24 27M72 4L48 66" />
          </svg>
        </div>
      </div>
      <div className="pos dp4" data-speed="0.7">
        <div className="sticker" data-rot="5">
          <div className="polaroid dpol">
            <div>
              <span className="pm">
                <Mark />
              </span>
              <b className="display">
                DevFest
                <br />
                Bogotá
              </b>
            </div>
            <span className="bar">
              <i style={{ background: "#4285f4" }} />
              <i style={{ background: "#ea4335" }} />
              <i style={{ background: "#fbbc05" }} />
            </span>
          </div>
        </div>
      </div>

      {PILLS.map(([k, label, bg, rot], i) => (
        <div
          className={"pos dpill pl" + (i + 1)}
          data-speed={0.5 + (i % 3) * 0.2}
          key={k}
        >
          <div className="sticker" data-rot={rot}>
            <div className="fpill" style={{ background: bg }}>
              {ICON[k]}
              <span>{label}</span>
            </div>
          </div>
        </div>
      ))}

      <div className="ring dring fade">
        <svg viewBox="0 0 138 138" aria-hidden="true">
          <defs>
            <path
              id="rp"
              d="M69 69m-52 0a52 52 0 1 1 104 0a52 52 0 1 1-104 0"
            />
          </defs>
          <text>
            <textPath href="#rp">
              MÓVIL · DESARROLLO · IA · CLOUD · WEB ·{" "}
            </textPath>
          </text>
        </svg>
        <span className="mono">{"</>"}</span>
      </div>
    </section>
  );
}
