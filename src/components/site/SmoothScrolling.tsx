import { useEffect, useRef } from "react";
import { useRouterState } from "@tanstack/react-router";
import { useReducedMotion } from "framer-motion";
import Lenis from "lenis";

export function SmoothScrolling() {
  const reduced = useReducedMotion();
  const instance = useRef<Lenis | null>(null);
  const location = useRouterState({ select: (state) => state.location });

  useEffect(() => {
    if (reduced) return;
    const lenis = new Lenis({ lerp: 0.08, smoothWheel: true, autoRaf: true, anchors: { offset: -76 } });
    instance.current = lenis;
    const observer = new MutationObserver(() => {
      if (document.body.style.overflow === "hidden") lenis.stop();
      else lenis.start();
    });
    observer.observe(document.body, { attributes: true, attributeFilter: ["style"] });
    return () => { observer.disconnect(); lenis.destroy(); instance.current = null; };
  }, [reduced]);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const target = location.hash ? document.getElementById(location.hash) : null;
      if (target) instance.current?.scrollTo(target, { offset: -76 });
      else if (!location.hash) instance.current?.scrollTo(0, { immediate: true });
    });
    return () => cancelAnimationFrame(frame);
  }, [location.pathname, location.hash]);
  return null;
}