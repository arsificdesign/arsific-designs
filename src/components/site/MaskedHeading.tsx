import { motion, useReducedMotion } from "framer-motion";
import { luxuryEase, editorialViewport } from "@/lib/motion";

export function MaskedHeading({ lines, className = "", as = "h2", load = false }: {
  lines: string[];
  className?: string;
  as?: "h1" | "h2";
  load?: boolean;
}) {
  const reduced = useReducedMotion();
  const Tag = as;
  return (
    <Tag className={`font-serif ${className}`}>
      {lines.map((line, index) => (
        <motion.span key={line} className="block overflow-hidden pb-[0.16em] -mb-[0.16em]"
          initial="hidden"
          {...(load ? { animate: "visible" } : { whileInView: "visible", viewport: editorialViewport })}>
          <motion.span
            className="block"
            variants={{ hidden: { y: reduced ? 0 : "115%", opacity: reduced ? 1 : 0 }, visible: { y: 0, opacity: 1 } }}
            transition={{ duration: reduced ? 0 : 1.05, delay: (load ? 0.2 : 0) + index * 0.1, ease: luxuryEase }}
          >{line}</motion.span>
        </motion.span>
      ))}
    </Tag>
  );
}