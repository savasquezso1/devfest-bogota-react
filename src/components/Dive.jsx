import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP, reduce } from "../gsap";

// Outermost ring first (drawn first, so inner rings sit on top).
// R = final radius in vw, measured from the bottom-centre of the screen.
const STEP = 13.16,
  BASE = 56.9;
const RINGS = [
  ["#ff4f1f", 5],
  ["#ffc22e", 4],
  ["#c8f53c", 3],
  ["#ff8fcf", 2],
  ["#f2eee3", 1],
  ["#121110", 0],
].map(([fill, i]) => ({ fill, R: BASE + STEP * i }));

export default function Dive({
  ready,
  title = "Beyond the code.",
  subtitle = "Build what's next",
}) {
  const root = useRef(null);
  const svg = useRef(null);
  const copy = useRef(null);
  const sub = useRef(null);

  useGSAP(
    () => {
      const circles = [...svg.current.querySelectorAll("circle")];
      const k = RINGS.map(() => ({ v: reduce ? 1 : 0 }));
      const draw = () => {
        const w = innerWidth / 100;
        circles.forEach((c, i) =>
          c.setAttribute("r", Math.max(0, k[i].v * RINGS[i].R * w)),
        );
      };
      draw();
      if (!ready || reduce) return;

      // Pinned: blue -> rings grow out of the bottom edge -> title rises -> subtitle fades in.
      const tl = gsap.timeline({
        onUpdate: draw,
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "+=260%",
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      });
      RINGS.forEach((_, i) =>
        tl.to(
          k[i],
          { v: 1, duration: 0.78, ease: "power2.out" },
          0.06 + i * 0.045,
        ),
      );
      tl.fromTo(
        copy.current,
        { y: () => innerHeight * 0.55, scale: 0.8 },
        { y: 0, scale: 1, duration: 0.95, ease: "power1.out" },
        0.08,
      );
      tl.fromTo(
        sub.current,
        { autoAlpha: 0, y: 24 },
        { autoAlpha: 1, y: 0, duration: 0.2, ease: "power2.out" },
        0.82,
      );
      tl.set({}, {}, 1.05); // hold the settled frame for a beat
      // Then the black disc swells until it fills the screen, so the next (dark) section starts seamlessly.
      const last = RINGS.length - 1;
      tl.to(
        k[last],
        {
          v: () =>
            (Math.hypot(innerWidth / 2, innerHeight) * 1.06) /
            ((RINGS[last].R * innerWidth) / 100),
          duration: 0.4,
          ease: "power2.in",
        },
        1.05,
      );
      tl.set({}, {}, 1.5);

      ScrollTrigger.addEventListener("refresh", draw);
      return () => ScrollTrigger.removeEventListener("refresh", draw);
    },
    { scope: root, dependencies: [ready], revertOnUpdate: true },
  );

  return (
    <section className="dv" id="dive" ref={root}>
      <svg
        className="dv-svg"
        ref={svg}
        width="100%"
        height="100%"
        aria-hidden="true"
      >
        {RINGS.map((r) => (
          <circle
            key={r.fill}
            cx="50%"
            cy="100%"
            r={reduce ? undefined : 0}
            fill={r.fill}
            stroke="#121110"
            strokeWidth="1.5"
          />
        ))}
      </svg>
      <div className="dv-center">
        <div className="dv-copy" ref={copy}>
          <h2 className="display">{title}</h2>
          <p className="dv-sub" ref={sub}>
            {subtitle}
          </p>
        </div>
      </div>
      <div className="dv-tex" />
    </section>
  );
}
