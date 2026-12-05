import { useRef } from "react";
import useReveals from "../hooks/useReveals";
import useArc from "../hooks/useArc";
import { services } from "../content";

export default function Services({ ready }) {
  const root = useRef(null);
  useReveals(root, ready);
  useArc(root, ready);
  return (
    <section className="s arc" id="services" ref={root}>
      <span className="tag mono rv">(03) Qué exploramos</span>
      <h2 className="display rl">
        Cuatro formas de<em>explorar la IA.</em>
      </h2>
      <div className="grid">
        {services.map(([title, text], i) => (
          <div className="card rv" key={title}>
            <span className="mono">0{i + 1}</span>
            <h3 className="display">{title}</h3>
            <p>{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
