import { useState, type FormEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { buildGmailCompose } from "@/lib/mailto";
import { Button } from "@/components/ui/button";
import { luxuryEase } from "@/lib/motion";
import { MaskedHeading } from "./MaskedHeading";
import { Reveal } from "./Reveal";

const MotionButton = motion.create(Button);

export function Contact() {
  const [msg, setMsg] = useState("");
  const [error, setError] = useState(false);
  const reduced = useReducedMotion();

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!msg.trim()) {
      setError(true);
      return;
    }
    setError(false);
    window.open(buildGmailCompose(msg), "_blank", "noopener,noreferrer");
  };

  return (
    <section id="contact" className="contact-section scroll-mt-[76px] bg-olive px-6 text-center">
      <MaskedHeading lines={["Design is better", "when it shines"]} className="contact-title text-cream" />
      <Reveal delay={0.1}>
        <p className="mt-6 text-base text-cream">Let’s collaborate to bring your brand vision to life</p>
        <form onSubmit={submit} noValidate className="mx-auto mt-6 flex max-w-sm flex-col items-center gap-3 sm:flex-row">
          <input
            aria-label="Share your thoughts"
            value={msg}
            onChange={(e) => {
              setMsg(e.target.value);
              if (error) setError(false);
            }}
            placeholder="Share your thoughts"
            className="w-full flex-1 rounded-full border border-grey-1/60 bg-transparent px-5 py-2 text-sm text-cream placeholder:text-grey-2 outline-hidden focus:border-chartreuse"
          />
          <MotionButton variant="brand" type="submit" whileHover={{ scale: reduced ? 1 : 1.03, opacity: 0.92 }} transition={{ duration: 0.5, ease: luxuryEase }} className="px-6 py-2 text-[11px] font-bold">
            SUBMIT
          </MotionButton>
        </form>
        <p aria-live="polite" className="mt-3 h-4 text-xs text-khaki">
          {error ? "Please write a short message before submitting." : ""}
        </p>
      </Reveal>
    </section>
  );
}
