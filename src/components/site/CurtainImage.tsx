import { motion, useReducedMotion } from "framer-motion";
import { editorialViewport, luxuryEase } from "@/lib/motion";

export function CurtainImage({ src, alt, className = "", delay = 0 }: { src: string; alt: string; className?: string; delay?: number }) {
  const reduced = useReducedMotion();
  const transition = { duration: reduced ? 0 : 1.1, delay: reduced ? 0 : delay, ease: luxuryEase };
  return (
    <motion.div className={`overflow-hidden ${className}`} initial="hidden" whileInView="visible" viewport={editorialViewport}>
      <motion.div className="h-full w-full" variants={{ hidden: { clipPath: reduced ? "inset(0% 0% 0% 0%)" : "inset(100% 0% 0% 0%)" }, visible: { clipPath: "inset(0% 0% 0% 0%)" } }} transition={transition}>
      <motion.img src={src} alt={alt} loading="lazy" className="h-full w-full object-cover"
        variants={{ hidden: { scale: reduced ? 1 : 1.18 }, visible: { scale: 1 } }} transition={transition} />
      </motion.div>
    </motion.div>
  );
}