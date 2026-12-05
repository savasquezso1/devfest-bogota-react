import { useRef } from "react";
import { gsap, useGSAP, reduce } from "../gsap";
import useReveals from "../hooks/useReveals";
import useArc from "../hooks/useArc";
import { process } from "../content";

const N = process.length;

function Art({ i }) {
  if (i === 0)
    return (
      <div className="ar ar1">
        <div className="bars">
          {[5, 9, 7, 13, 4].map((h, k) => (
            <i key={k} style={{ height: h + "em" }} />
          ))}
        </div>
        <div className="lens">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="#121110"
            strokeWidth="2.6"
            strokeLinecap="round"
          >
            <circle cx="10" cy="10" r="6.5" />
            <path d="M15 15l5.5 5.5" />
          </svg>
        </div>
        <span className="hand">¡consulta tus datos!</span>
      </div>
    );
  if (i === 1)
    return (
      <div className="ar ar2">
        {[
          ["Archivos", "✓", "#ffc22e", -3],
          ["Reportes", "✓", "#ff8fcf", 2],
          ["Hojas", "✓", "#c8f53c", -2],
          ["Agentes", "✓", "#f2eee3", 3],
        ].map(([t, v, c, r]) => (
          <div key={t} style={{ background: c, transform: `rotate(${r}deg)` }}>
            <b className="display">
              {t}
              <br />
              {v}
            </b>
          </div>
        ))}
        <svg viewBox="0 0 100 100" preserveAspectRatio="none">
          <path
            d="M47 22 L53 55"
            stroke="#ff4f1f"
            strokeWidth="1"
            strokeDasharray="2 2"
            fill="none"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </div>
    );
  if (i === 2)
    return (
      <div className="ar ar3">
        {[
          ["VENTAS", "#ff4f1f", -14],
          ["CLIENTES", "#2e3bff", -3],
          ["¿QUÉ\nPASA?", "#ffc22e", 8],
        ].map(([t, c, r], k) => (
          <div key={k} style={{ transform: `rotate(${r}deg)`, zIndex: k }}>
            <span style={{ background: c }}>
              <b className="display">{t}</b>
            </span>
          </div>
        ))}
        <u>♥</u>
      </div>
    );
  if (i === 3)
    return (
      <div className="ar ar4">
        <small className="mono">Ruta de la solicitud</small>
        {[
          "Reconocer la intención",
          "Clasificar la solicitud",
          "Dirigir al servicio",
          "Medir la confianza",
          "Apoyo humano si hay duda",
        ].map((t) => (
          <p key={t}>
            <i>✓</i>
            {t}
          </p>
        ))}
      </div>
    );
  return (
    <div className="ar ar5">
      <small className="mono">De la idea al producto</small>
      <svg viewBox="0 0 100 60" preserveAspectRatio="none">
        <path
          d="M2 52 L14 49 L26 50 L38 38 L50 41 L62 26 L74 22 L96 4 L96 56 L2 56Z"
          fill="#c8f53c"
          opacity=".45"
        />
        <path
          d="M2 52 L14 49 L26 50 L38 38 L50 41 L62 26 L74 22 L96 4"
          fill="none"
          stroke="#121110"
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <i style={{ left: "38%", top: "60%" }} />
      <i style={{ left: "62%", top: "39%" }} />
      <u>✦</u>
      <b className="display">IDEA → APP</b>
    </div>
  );
}

export default function Process({ ready }) {
  const root = useRef(null);
  const stack = useRef(null);
  useReveals(root, ready);
  useArc(root, ready);

  // Each card that gets covered tilts, shrinks and darkens a little more as later cards slide over it.
  useGSAP(
    () => {
      if (!ready || reduce) return;
      const wraps = [...stack.current.children];
      const inners = wraps.map((w) => w.firstElementChild);
      inners.forEach((el, i) => {
        for (let j = i + 1; j < N; j++) {
          const k = j - i - 1;
          gsap.fromTo(
            el,
            {
              scale: 1 - 0.022 * k,
              rotation: k === 0 ? 0 : -0.9,
              filter: `brightness(${1 - 0.14 * k})`,
            },
            {
              scale: 1 - 0.022 * (k + 1),
              rotation: -0.9,
              filter: `brightness(${1 - 0.14 * (k + 1)})`,
              ease: "none",
              immediateRender: false,
              scrollTrigger: {
                trigger: wraps[j],
                start: "top bottom",
                end: () =>
                  "top " +
                  (wraps[j].offsetHeight
                    ? getComputedStyle(wraps[j]).top
                    : "20%"),
                scrub: true,
                invalidateOnRefresh: true,
              },
            },
          );
        }
      });
    },
    { scope: root, dependencies: [ready], revertOnUpdate: true },
  );

  return (
    <section className="pr arc" id="process" ref={root}>
      <div className="pr-head">
        <span className="tag mono rv">(05) Lo que podemos hacer</span>
        <h2 className="display rl">
          Lo que podemos<em>hacer posible.</em>
        </h2>
        <p className="rv">
          Tres charlas, infinitas posibilidades. Desde proyectos académicos más
          inteligentes hasta soluciones para el mundo real, descubrimos cómo
          transformar lo aprendido en ideas que generan impacto.
        </p>
      </div>
      <div className="pr-stack" ref={stack}>
        {process.map(([word, sub, head, text, chips, color], i) => (
          <div className="pc-w" key={word} style={{ "--i": i }}>
            <article className="pc" style={{ "--c": color }}>
              <div className="pc-l">
                <span className="mono pc-step">
                  Paso {i + 1} de {N}
                </span>
                <b className="pc-num display">0{i + 1}</b>
                <h3 className="pc-word display">{word}</h3>
                <em className="pc-sub">{sub}</em>
                <h4 className="pc-head">{head}</h4>
                <p>{text}</p>
                <ul>
                  {chips.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </div>
              <div className="pc-r">
                <Art i={i} />
              </div>
            </article>
          </div>
        ))}
      </div>
    </section>
  );
}
