import { gsap, SplitText, useGSAP, reduce } from "../gsap";

// Headings (.rl) reveal by masked line, everything else (.rv) fades up.
export default function useReveals(scope, ready) {
  useGSAP(
    () => {
      if (!ready || reduce) return;
      const q = gsap.utils.selector(scope);
      q(".rl").forEach((h) => {
        const s = SplitText.create(h, { type: "lines", mask: "lines" });
        gsap.from(s.lines, {
          yPercent: 110,
          duration: 1,
          stagger: 0.1,
          ease: "expo.out",
          scrollTrigger: { trigger: h, start: "top 85%" },
        });
      });
      q(".rv").forEach((e) => {
        gsap.from(e, {
          autoAlpha: 0,
          y: 40,
          duration: 0.9,
          ease: "expo.out",
          scrollTrigger: { trigger: e, start: "top 90%" },
        });
      });
    },
    { scope, dependencies: [ready], revertOnUpdate: true },
  );
}
