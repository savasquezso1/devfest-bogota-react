import { useEffect, useRef } from "react";
import { gsap, useGSAP, reduce } from "../gsap";
import useReveals from "../hooks/useReveals";
import useArc from "../hooks/useArc";

// Rainbow rings (outer first) centred on the section's top-left corner; radii in SVG units, stroke 38.
const RAINBOW = [
  ["#ff4f1f", 271],
  ["#ff8fcf", 233],
  ["#ffc22e", 195],
  ["#c8f53c", 157],
  ["#2e3bff", 119],
];

export default function Contact({ ready }) {
  const root = useRef(null);
  const sun = useRef(null);
  const rays = useRef(null);
  const face = useRef(null);
  useReveals(root, ready);

  useArc(root, ready);

  // The rainbow sweeps around its centre as the section scrolls in: all rings advance together from the left edge.
  useGSAP(
    () => {
      const paths = gsap.utils.toArray(".rb path.c", root.current);
      if (!ready || reduce) {
        gsap.set(paths, { strokeDashoffset: 0 });
        return;
      }
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: root.current,
          start: "top 78%",
          end: "top 4%",
          scrub: 0.4,
        },
      });
      // every ring shares the same progress, so the cut ends line up on one ray, like a loading bar bending round the curve
      tl.fromTo(
        paths,
        { strokeDashoffset: 100 },
        { strokeDashoffset: 0, duration: 1 },
      );
    },
    { scope: root, dependencies: [ready], revertOnUpdate: true },
  );

  // The sun's pupils follow the pointer; rays turn slowly; eyes blink at random.
  useEffect(() => {
    const svg = sun.current;
    if (!svg) return;
    const eyes = [...svg.querySelectorAll(".eye")];
    const pupils = eyes.map((el) => el.querySelector(".pu"));
    const R = 17;
    const move = (e) => {
      const pt = svg.createSVGPoint();
      pt.x = e.clientX;
      pt.y = e.clientY;
      const m = svg.getScreenCTM();
      if (!m) return;
      const p = pt.matrixTransform(m.inverse());
      eyes.forEach((el, i) => {
        const cx = +el.dataset.cx,
          cy = +el.dataset.cy;
        const dx = p.x - cx,
          dy = p.y - cy;
        const d = Math.hypot(dx, dy) || 1;
        const k = Math.min(1, d / 120) * R;
        pupils[i].setAttribute(
          "transform",
          `translate(${(dx / d) * k} ${(dy / d) * k})`,
        );
      });
      if (!reduce)
        gsap.to(face.current, {
          x: Math.max(-1, Math.min(1, (p.x - 200) / 400)) * 10,
          y: Math.max(-1, Math.min(1, (p.y - 200) / 400)) * 8,
          duration: 0.6,
          ease: "power3.out",
          overwrite: true,
        });
    };
    addEventListener("pointermove", move);
    let blink;
    if (!reduce) {
      const loop = () => {
        blink = gsap.delayedCall(2.2 + Math.random() * 3, () => {
          gsap
            .timeline({ onComplete: loop })
            .to(eyes, {
              scaleY: 0.08,
              transformOrigin: "50% 50%",
              duration: 0.09,
            })
            .to(eyes, { scaleY: 1, duration: 0.12 });
        });
      };
      loop();
    }
    return () => {
      removeEventListener("pointermove", move);
      blink && blink.kill();
    };
  }, []);

  useGSAP(
    () => {
      if (!ready || reduce) return;
      gsap.to(rays.current, {
        rotation: 360,
        svgOrigin: "200 200",
        duration: 48,
        ease: "none",
        repeat: -1,
      });
      gsap.from(sun.current, {
        scale: 0.6,
        rotate: -12,
        autoAlpha: 0,
        duration: 1.2,
        ease: "back.out(1.8)",
        scrollTrigger: { trigger: sun.current, start: "top 85%" },
      });
    },
    { scope: root, dependencies: [ready], revertOnUpdate: true },
  );

  const boing = () => {
    if (!reduce)
      gsap.fromTo(
        face.current,
        { scale: 0.9 },
        { scale: 1, duration: 0.8, ease: "elastic.out(1.2,0.4)" },
      );
  };

  return (
    <section className="s" id="contact" ref={root}>
      <svg className="rb" viewBox="0 0 300 300" aria-hidden="true">
        {RAINBOW.map(([c, r]) => (
          <g key={c}>
            <path
              className="c"
              d={`M0 ${r} A${r} ${r} 0 0 0 ${r} 0`}
              pathLength="100"
              strokeDasharray="100"
              strokeDashoffset="100"
              fill="none"
              stroke="#121110"
              strokeWidth="44"
            />
            <path
              className="c"
              d={`M0 ${r} A${r} ${r} 0 0 0 ${r} 0`}
              pathLength="100"
              strokeDasharray="100"
              strokeDashoffset="100"
              fill="none"
              stroke={c}
              strokeWidth="38"
            />
          </g>
        ))}
      </svg>
      <div style={{ textAlign: "center", position: "relative", zIndex: 1 }}>
        <span className="tag mono rv">(07) Hablemos</span>
        <h2 className="display rl">
          Todo empieza con
          <em style={{ color: "var(--lime)" }}>una buena idea.</em>
        </h2>
      </div>
      <svg
        className="sun"
        viewBox="0 0 400 400"
        ref={sun}
        onClick={boing}
        role="img"
        aria-label="Un sol que sigue el cursor con la mirada"
      >
        <g ref={rays}>
          {Array.from({ length: 16 }, (_, i) => (
            <path
              key={i}
              d="M188 24 L212 24 L200 -26Z"
              transform={`rotate(${i * 22.5} 200 200)`}
              fill={i % 2 ? "#ff8fcf" : "#ffc22e"}
              stroke="#121110"
              strokeWidth="5"
              strokeLinejoin="round"
            />
          ))}
        </g>
        <g ref={face}>
          <circle
            cx="200"
            cy="200"
            r="132"
            fill="#ffd21f"
            stroke="#121110"
            strokeWidth="7"
          />
          <circle cx="128" cy="236" r="19" fill="#ff8fcf" opacity=".8" />
          <circle cx="272" cy="236" r="19" fill="#ff8fcf" opacity=".8" />
          {[
            [152, 180],
            [248, 180],
          ].map(([cx, cy]) => (
            <g key={cx} className="eye" data-cx={cx} data-cy={cy}>
              <ellipse
                cx={cx}
                cy={cy}
                rx="30"
                ry="36"
                fill="#fff"
                stroke="#121110"
                strokeWidth="6"
              />
              <circle className="pu" cx={cx} cy={cy} r="15" fill="#121110" />
            </g>
          ))}
          <path
            d="M150 248 Q200 296 250 248"
            fill="none"
            stroke="#121110"
            strokeWidth="8"
            strokeLinecap="round"
          />
        </g>
      </svg>
      <p className="sun-hint hand">¡mueve el cursor, te estoy mirando!</p>
    </section>
  );
}
