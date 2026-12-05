import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger, reduce } from "../gsap";

// Smooth scroll wired to ScrollTrigger.
export default function useLenis(enabled) {
  useEffect(() => {
    if (!enabled || reduce) return;
    const lenis = new Lenis({ lerp: 0.1 });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, [enabled]);
}
