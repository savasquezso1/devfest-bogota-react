import { logos } from "../content";

// The list is rendered twice so the CSS marquee (-50%) loops without a gap.
export default function Logos() {
  const row = (hidden) =>
    logos.map(([font, name], i) => (
      <span key={(hidden ? "b" : "a") + i} aria-hidden={hidden || undefined}>
        <span className={"lg " + font}>{name}</span>
        <i>✦</i>
      </span>
    ));
  return (
    <div className="logos" aria-label="Temas del DevFest">
      <div className="lt">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
