import { useRef } from "react";
import { gsap, useGSAP, reduce } from "../gsap";

const STRIPES = ["#ff4f1f", "#ff8fcf", "#ffc22e", "#c8f53c", "#2e3bff"];

export default function Footer({ ready }) {
  const root = useRef(null);
  useGSAP(
    () => {
      if (!ready || reduce) return;
      gsap.from(".ft-stripes i", {
        scaleX: 0,
        transformOrigin: "0 50%",
        duration: 1.1,
        ease: "expo.out",
        stagger: 0.08,
        scrollTrigger: { trigger: root.current, start: "top 92%" },
      });
      gsap.from(".ft-big span", {
        yPercent: 110,
        duration: 1,
        ease: "expo.out",
        stagger: 0.045,
        scrollTrigger: { trigger: root.current, start: "top 85%" },
      });
    },
    { scope: root, dependencies: [ready], revertOnUpdate: true },
  );

  return (
    <footer className="foot" ref={root}>
      <div className="ft-stripes" aria-hidden="true">
        {STRIPES.map((c) => (
          <i key={c} style={{ background: c }} />
        ))}
      </div>
      <div className="ft-main">
        <div className="ft-big display" aria-label="DevFest Bogotá 2026">
          <div className="ft-row">
            {[..."DEVFEST"].map((l, i) => (
              <span key={i} aria-hidden="true">
                {l}
              </span>
            ))}
            <b className="ft-code mono" aria-hidden="true">
              {"</>"}
            </b>
          </div>
          <div className="ft-row">
            {[..."BOGOTÁ"].map((l, i) => (
              <span key={i} aria-hidden="true">
                {l}
              </span>
            ))}
            <em className="ft-year" aria-hidden="true">
              2026
            </em>
          </div>
        </div>
        <ul className="ft-tags mono" aria-hidden="true">
          <li>Google Developers</li>
          <li>ADSO</li>
          <li>IA</li>
          <li>Comunidad</li>
        </ul>
      </div>
      <div className="ft-bar mono">
        <span>© 2026 DevFest Bogotá. Todos los derechos reservados.</span>
        <span>Aprendices ADSO</span>
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          Volver arriba ↑
        </button>
      </div>
    </footer>
  );
}
