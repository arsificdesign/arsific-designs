import { motion, useAnimationFrame, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, useVelocity } from "framer-motion";

const text = "BRANDING • PRESENTATIONS • INFOGRAPHICS • PRINTABLES • WEBSITES • ";

export function ServiceMarquee() {
  const reduced = useReducedMotion();
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const speed = useSpring(velocity, { damping: 40, stiffness: 120 });
  const position = useMotionValue(0);
  const x = useTransform(position, value => `${-((value % 50 + 50) % 50)}%`);
  useAnimationFrame((_time, delta) => {
    if (reduced) return;
    position.set(position.get() + Math.min(delta, 64) / 1000 * (1.8 + Math.min(Math.abs(speed.get()) / 900, 5)));
  });
  return (
    <div aria-hidden="true" className="mt-10 overflow-hidden border-y border-olive/20 py-3 text-olive-muted">
      <motion.div style={{ x: reduced ? 0 : x }} className="flex w-max text-xs font-medium">
        {[0, 1].map(copy => <span key={copy} className="shrink-0 whitespace-nowrap">{text.repeat(3)}</span>)}
      </motion.div>
    </div>
  );
}