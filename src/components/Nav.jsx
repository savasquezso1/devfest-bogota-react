import { useRef } from "react";
import { gsap, Draggable, useGSAP } from "../gsap";
import { nav, site } from "../content";

export default function Nav() {
  const sign = useRef(null);
  const cord = useRef(null);

  // Pull cord: drag the sign down, it springs back.
  useGSAP(() => {
    Draggable.create(sign.current, {
      type: "y",
      bounds: { minY: 0, maxY: 90 },
      onDrag() {
        cord.current.style.height = 56 + this.y + "px";
      },
      onRelease() {
        gsap.to(sign.current, {
          y: 0,
          duration: 0.9,
          ease: "elastic.out(1,.35)",
          onUpdate() {
            cord.current.style.height =
              56 + gsap.getProperty(sign.current, "y") + "px";
          },
        });
      },
    });
  });

  return (
    <>
      <nav>
        {nav.map(([href, label]) => (
          <a key={href} href={href}>
            {label}
          </a>
        ))}
      </nav>
      <a className="logo display" href="#hero">
        {site.brand} <span className="code">{"</>"}</span>
      </a>
      <a className="cta" href="#process">
        Nuestro recorrido ↗
      </a>
      <div className="pull">
        <i ref={cord} />
        <b ref={sign} className="display">
          <u />
          <span>{"</>"}</span>
        </b>
      </div>
    </>
  );
}
