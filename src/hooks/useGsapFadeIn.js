import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";

export function useGsapFadeIn(options = {}) {
  const ref = useRef(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.from(el, {
        opacity: 0,
        y: 30,
        duration: options.duration ?? 0.9,
        ease: options.ease ?? "power3.out",
        delay: options.delay ?? 0,
      });
    }, el);

    return () => ctx.revert();
  }, [options.delay, options.duration, options.ease]);

  return ref;
}

