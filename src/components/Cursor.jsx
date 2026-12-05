import { useEffect, useRef } from "react";
import { gsap } from "../gsap";

const HOVERABLE = "a,button,summary,.sticker";

// Custom cursor ring. One delegated listener instead of one per element.
export default function Cursor() {
  const ref = useRef(null);
  useEffect(() => {
    if (matchMedia("(hover:none)").matches) return;
    const ring = ref.current;
    const cx = gsap.quickTo(ring, "x", { duration: 0.35, ease: "power3" });
    const cy = gsap.quickTo(ring, "y", { duration: 0.35, ease: "power3" });
    const move = (e) => {
      cx(e.clientX);
      cy(e.clientY);
    };
    const over = (e) => {
      const on = !!e.target.closest?.(HOVERABLE);
      gsap.to(ring, { scale: on ? 1.7 : 1, duration: 0.3, overwrite: "auto" });
    };
    addEventListener("pointermove", move);
    addEventListener("pointerover", over);
    return () => {
      removeEventListener("pointermove", move);
      removeEventListener("pointerover", over);
    };
  }, []);
  return <div className="cur" ref={ref} />;
}
