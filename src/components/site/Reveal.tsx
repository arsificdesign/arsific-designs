import { motion, useReducedMotion, type HTMLMotionProps } from "framer-motion";
import { luxuryEase, editorialViewport } from "@/lib/motion";

export function Reveal({ delay = 0, ...props }: HTMLMotionProps<"div"> & { delay?: number }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      initial={{ opacity: reduced ? 1 : 0, y: reduced ? 0 : 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={editorialViewport}
      transition={{ duration: reduced ? 0 : 0.85, delay: reduced ? 0 : delay, ease: luxuryEase }}
      {...props}
    />
  );
}
