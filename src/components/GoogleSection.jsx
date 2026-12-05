import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP, reduce } from "../gsap";
import useReveals from "../hooks/useReveals";
import { googleAds, googleRows, googleTabs } from "../content";

const ICONS = {
  star: (
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient id="gst" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4285f4" />
          <stop offset=".5" stopColor="#ff6b9a" />
          <stop offset="1" stopColor="#ff9a2e" />
        </linearGradient>
      </defs>
      <path
        d="M32 4c2 14 14 26 28 28-14 2-26 14-28 28-2-14-14-26-28-28C18 30 30 18 32 4z"
        fill="url(#gst)"
      />
    </svg>
  ),
  grid: (
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <rect x="8" y="10" width="30" height="38" rx="5" fill="#4285f4" />
      <rect x="14" y="20" width="18" height="4" rx="2" fill="#fff" />
      <rect x="14" y="29" width="18" height="4" rx="2" fill="#fff" />
      <path d="M34 30l12-10 14 22-8 12H26z" fill="#34a853" />
      <circle cx="48" cy="16" r="6" fill="#ea4335" />
    </svg>
  ),
  cloud: (
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <path
        d="M18 46a12 12 0 0 1-1-24 16 16 0 0 1 30 4 10 10 0 0 1-2 20z"
        fill="none"
        stroke="#4285f4"
        strokeWidth="9"
        strokeLinejoin="round"
      />
      <path
        d="M46 46a10 10 0 0 0 2-20"
        fill="none"
        stroke="#fbbc05"
        strokeWidth="9"
        strokeLinecap="round"
      />
      <path
        d="M18 46a12 12 0 0 1-1-24"
        fill="none"
        stroke="#ea4335"
        strokeWidth="9"
        strokeLinecap="round"
      />
      <path
        d="M20 46h26"
        stroke="#34a853"
        strokeWidth="9"
        strokeLinecap="round"
      />
    </svg>
  ),
};

const Search = () => (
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
);

export default function GoogleSection({ ready }) {
  const root = useRef(null);
  const gq = useRef(null);
  const cnt = useRef(null);
  useReveals(root, ready);

  // The card is sticky in CSS. Scrolling the list swaps the ad, retypes the query, and counts up.
  useGSAP(
    () => {
      if (!ready || reduce) return;
      const q = gsap.utils.selector(root);
      const ads = q(".ad"),
        tabs = q(".tabs span");
      let cur = 0,
        tw;
      const tq = { n: 0 };
      const typeQ = (str) => {
        tw && tw.kill();
        tq.n = 0;
        tw = gsap.to(tq, {
          n: str.length,
          duration: 0.7,
          ease: "none",
          onUpdate() {
            gq.current.textContent = str.slice(0, Math.round(tq.n));
          },
        });
      };
      const setAd = (i) => {
        if (i === cur) return;
        cur = i;
        ads.forEach((a, k) => a.classList.toggle("on", k === i));
        tabs.forEach((t, k) =>
          t.classList.toggle("act", k === googleAds[i].tab),
        );
        cnt.current.textContent = i + 1;
        typeQ(ads[i].dataset.q);
      };
      ScrollTrigger.create({
        trigger: q(".gstage")[0],
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        onUpdate(self) {
          setAd(
            Math.min(ads.length - 1, Math.floor(self.progress * ads.length)),
          );
        },
      });
      if (matchMedia("(min-width:901px)").matches) {
        gsap.from(q(".gcard"), {
          y: 60,
          rotate: -2,
          autoAlpha: 0,
          duration: 1,
          ease: "expo.out",
          scrollTrigger: { trigger: q(".gstage")[0], start: "top 70%" },
        });
        gsap.from(q(".grow"), {
          y: 40,
          autoAlpha: 0,
          duration: 0.9,
          stagger: 0.12,
          ease: "expo.out",
          scrollTrigger: { trigger: q(".gstage")[0], start: "top 60%" },
        });
      }
      return () => {
        ads.forEach((a, k) => a.classList.toggle("on", k === 0));
        tabs.forEach((t, k) =>
          t.classList.toggle("act", k === googleAds[0].tab),
        );
        gq.current.textContent = googleAds[0].q;
        cnt.current.textContent = 1;
      };
    },
    { scope: root, dependencies: [ready], revertOnUpdate: true },
  );

  return (
    <section className="gg" id="google" ref={root}>
      <div className="gstage">
        <div className="gpin">
          <div className="gleft">
            <span className="tag bl mono rv">
              (02) Las charlas que nos inspiraron
            </span>
            <h2 className="display rl gh2">
              Las charlas que
              <span className="se2">impulsaron nuestro aprendizaje.</span>
            </h2>
            <svg className="gsp" viewBox="0 0 70 70" aria-hidden="true">
              <g stroke="#ffd21f" strokeWidth="7" strokeLinecap="round">
                <path d="M6 36L18 8" />
                <path d="M24 44L52 22" />
                <path d="M32 62l30-8" />
              </g>
            </svg>
            <div className="gwrap">
              <div className="gcard">
                <div className="q">
                  <Search />
                  <span className="qt">
                    <span ref={gq}>{googleAds[0].q}</span>
                    <i className="qc" />
                  </span>
                  <u>Buscar</u>
                </div>
                <div className="tabs mono">
                  {googleTabs.map((t, k) => (
                    <span
                      key={t}
                      className={k === googleAds[0].tab ? "act" : undefined}
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="ads">
                  {googleAds.map((a, i) => (
                    <div
                      key={a.title}
                      className={"ad" + (i === 0 ? " on" : "")}
                      data-q={a.q}
                    >
                      <div className="who">
                        <i>
                          <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            strokeWidth="4.5"
                            strokeLinecap="round"
                            aria-hidden="true"
                          >
                            <path d="M5 5l7 7-7 7" stroke="#ea4335" />
                            <path d="M12 5l7 7-7 7" stroke="#4285f4" />
                          </svg>
                        </i>
                        <span>
                          {a.name}
                          <small>{a.sub}</small>
                        </span>
                      </div>
                      <h4>{a.title}</h4>
                      <p>{a.body}</p>
                      <span className="stk display">
                        {a.sticker}
                        <svg viewBox="0 0 40 40" aria-hidden="true">
                          <path
                            d="M20 0c1 11 9 19 20 20-11 1-19 9-20 20-1-11-9-19-20-20C11 19 19 11 20 0z"
                            fill="#ffd21f"
                            stroke="#121110"
                            strokeWidth="2"
                          />
                        </svg>
                      </span>
                    </div>
                  ))}
                </div>
                {[0, 1].map((k) => (
                  <div className="sk" key={k}>
                    <i />
                    <b />
                    <s />
                    <s />
                    <s className="sk2" />
                  </div>
                ))}
                <div className="won">
                  <b className="display">
                    +<em ref={cnt}>1</em>
                  </b>
                  <span>
                    charlas
                    <br />
                    exploradas
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className="glist">
            <span className="mono lbl">Lo que exploramos</span>
            <div className="rg">
              {googleRows.map(([name, text, icon], i) => (
                <div className="row grow" key={name}>
                  <span className="mono">G/0{i + 1}</span>
                  <div>
                    <h3 className="display">{name}</h3>
                    <p>{text}</p>
                  </div>
                  <i
                    className="ico"
                    style={{ "--r": ["6deg", "-8deg", "5deg"][i] }}
                  >
                    {ICONS[icon]}
                  </i>
                </div>
              ))}
            </div>
            <a className="gcta grow" href="#toolkit">
              <b className="mono">{"</>"}</b>
              <span>
                Conoce los aprendizajes, herramientas y cómo los aplicamos en
                ADSO.
              </span>
              <i>↗</i>
              <svg viewBox="0 0 60 60" aria-hidden="true">
                <g stroke="#121110" strokeWidth="4" strokeLinecap="round">
                  <path d="M6 44L24 30" />
                  <path d="M20 54l30-14" />
                  <path d="M36 14l16 10" />
                </g>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
