import { useEffect, useRef } from "react";
import { useRouterState } from "@tanstack/react-router";
import { useReducedMotion } from "framer-motion";
import Lenis from "lenis";

export function SmoothScrolling() {
  const reduced = useReducedMotion();
  const instance = useRef<Lenis | null>(null);
  const paused = useRef(false);
  const location = useRouterState({ select: (state) => state.location });

  useEffect(() => {
    if (reduced) return;
    const lenis = new Lenis({ lerp: 0.08, smoothWheel: true, autoRaf: true, anchors: { offset: -76 } });
    instance.current = lenis;
    const observer = new MutationObserver(() => {
      const locked = document.body.style.overflow === "hidden";
      paused.current = locked;
      if (locked) lenis.stop();
      else lenis.start();
    });
    observer.observe(document.body, { attributes: true, attributeFilter: ["style"] });
    return () => { observer.disconnect(); lenis.destroy(); instance.current = null; paused.current = false; };
  }, [reduced]);

  useEffect(() => {
    const startedAt = Date.now();
    let frame = 0;
    let timer = 0;
    // A dialog (mobile menu) locks the page while it closes; wait for the unlock so
    // an anchor chosen inside it still lands on the right section.
    const attempt = () => {
      if (paused.current && Date.now() - startedAt < 900) {
        timer = window.setTimeout(attempt, 60);
        return;
      }
      const target = location.hash ? document.getElementById(location.hash) : null;
      if (target) instance.current?.scrollTo(target, { offset: -76 });
      else if (!location.hash) instance.current?.scrollTo(0, { immediate: true });
    };
    frame = requestAnimationFrame(attempt);
    return () => { cancelAnimationFrame(frame); window.clearTimeout(timer); };
  }, [location.pathname, location.hash]);
  return null;
}