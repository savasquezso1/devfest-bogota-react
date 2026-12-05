import { gsap, useGSAP, reduce } from "../gsap";

// Sections with a rounded top: the curve flattens as the section scrolls into place.
export default function useArc(ref, ready, from = 14) {
  useGSAP(
    () => {
      if (!ready || reduce) return;
      gsap.fromTo(
        ref.current,
        { "--arc": from },
        {
          "--arc": 0,
          ease: "none",
          scrollTrigger: {
            trigger: ref.current,
            start: "top bottom",
            end: "top 20%",
            scrub: true,
          },
        },
      );
    },
    { dependencies: [ready], revertOnUpdate: true },
  );
}
