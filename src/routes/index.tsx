import { createFileRoute, Link } from "@tanstack/react-router";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowDown, X } from "lucide-react";
import { publicAsset } from "@/lib/public-asset";
import { CurtainImage } from "@/components/site/CurtainImage";
import { OurServices } from "@/components/site/OurServices";
import { Reveal } from "@/components/site/Reveal";
import { buildGmailCompose } from "@/lib/mailto";
import { Button } from "@/components/ui/button";
import { MaskedHeading } from "@/components/site/MaskedHeading";
import { luxuryEase, editorialViewport } from "@/lib/motion";
import { useIsMobile } from "@/hooks/use-mobile";

const MotionButton = motion.create(Button);

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Arsific Designs — Digital, Printable & Website Design" },
      { name: "description", content: "Presentations, invites, flyers and websites crafted with care by Arsific Designs." },
      { property: "og:title", content: "Arsific Designs" },
      { property: "og:description", content: "Presentations, invites, flyers and websites crafted with care." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

// Replace `src` with an image URL to fill a gallery tile.
const gallery: { label: string; src?: string; area: string }[] = [
  { label: "Gallery 1", area: "sm:col-start-1 sm:row-span-2" },
  { label: "Gallery 2", area: "sm:col-start-2 sm:row-span-2" },
  { label: "Gallery 3", area: "sm:col-span-2 sm:col-start-3 sm:row-start-1" },
  { label: "Gallery 4", area: "sm:col-span-2 sm:col-start-5 sm:row-start-1" },
  { label: "Gallery 5", area: "sm:col-start-3 sm:row-start-2" },
  { label: "Gallery 6", area: "sm:col-span-3 sm:col-start-4 sm:row-start-2" },
];

function Index() {
  return (
    <main>
      <ScrollStory />
      <div className="canvas-paper">
        <About />
        <Gallery />
        <Contact />
      </div>
    </main>
  );
}

function ScrollStory() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const mobile = useIsMobile();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const scale = useTransform(scrollYProgress, [0, 0.45, 0.85, 1], reduced ? [1, 1, 1, 1] : mobile ? [1, 1.12, 1.12, 1.12] : [1.02, 1.25, 1.25, 1.25]);
  const x = useTransform(scrollYProgress, [0, 0.45, 1], reduced || mobile ? ["0%", "0%", "0%"] : ["0%", "-4%", "-4%"]);
  const y = useTransform(scrollYProgress, [0, 0.45, 1], reduced ? ["0%", "0%", "0%"] : mobile ? ["0%", "-2%", "-2%"] : ["0%", "-5%", "-5%"]);

  return (
    <section ref={ref} aria-label="Arsific design story" className="relative min-h-[200vh] bg-olive pb-[100vh]">
      <div aria-hidden="true" className="sticky top-0 z-0 -mb-[100vh] h-screen w-full overflow-hidden">
        <motion.img src={publicAsset("images/hero_paint.jpg")} alt="" fetchPriority="high" style={{ scale, x, y }} className="h-full w-full object-cover object-center" />
      </div>
      <div className="relative z-10">
        <Hero progress={scrollYProgress} />
        <div className="relative z-10 pb-12 sm:pb-20">
          <OurServices canvas />
        </div>
      </div>
    </section>
  );
}

function Hero({ progress }: { progress: MotionValue<number> }) {
  const reduced = useReducedMotion();
  const titleY = useTransform(progress, [0, 0.45], reduced ? [0, 0] : [0, -80]);
  const opacity = useTransform(progress, [0, 0.4], reduced ? [1, 1] : [1, 0]);
  const indicatorOpacity = useTransform(progress, [0, 0.12], reduced ? [1, 1] : [1, 0]);

  return (
    <section id="top" className="hero-section relative flex scroll-mt-[76px] items-center justify-center">
      <motion.div style={{ y: titleY, opacity }} className="relative px-6 text-center">
        <h1 aria-label="Arsific Designs" className="hero-title font-serif text-primary-foreground">
          {"Arsific Designs".split(" ").map((word, wordIndex) => (
            <span key={word} aria-hidden="true" className="inline-block whitespace-nowrap">
              {word.split("").map((letter, index) => <span key={index} className="inline-block overflow-hidden pb-[0.16em] -mb-[0.16em] align-bottom">
                <motion.span className="inline-block" initial={{ y: reduced ? 0 : "110%" }} animate={{ y: 0 }} transition={{ duration: reduced ? 0 : 1.05, delay: reduced ? 0 : 0.2 + (wordIndex * 7 + index) * 0.035, ease: luxuryEase }}>{letter}</motion.span>
              </span>)}{wordIndex === 0 && <span className="inline-block w-[0.22em]" />}
            </span>
          ))}
        </h1>
        <motion.div initial={{ opacity: reduced ? 1 : 0, y: reduced ? 0 : 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: reduced ? 0 : 0.65, duration: 0.8, ease: luxuryEase }}>
          <ExploreButton />
        </motion.div>
      </motion.div>
      <motion.div aria-hidden="true" style={{ opacity: indicatorOpacity }} className="absolute inset-x-0 bottom-7 flex flex-col items-center gap-2 text-cream">
        <span className="text-[10px] font-medium">SCROLL TO EXPLORE</span>
        <ArrowDown className="h-4 w-4" />
      </motion.div>
    </section>
  );
}

function ExploreButton() {
  const reduced = useReducedMotion();
  return (
    <motion.span
      className="mt-6 inline-block sm:mt-8"
      whileHover={{ scale: reduced ? 1 : 1.03, opacity: 0.92, filter: "brightness(1.06)" }}
      whileTap={{ scale: reduced ? 1 : 0.99 }}
      transition={{ duration: 0.5, ease: luxuryEase }}
    >
      <Button asChild variant="brand" className="h-auto px-7 py-3 text-[11px] font-bold">
        <Link to="/services">EXPLORE SERVICES</Link>
      </Button>
    </motion.span>
  );
}

function About() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const portraitY = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [22, -22]);
  const textY = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [-6, 6]);
  return (
    <section ref={ref} className="about-section bg-chartreuse">
      <div className="about-layout mx-auto grid items-center">
        <motion.div style={{ y: portraitY }} className="about-portrait">
          <CurtainImage src={publicAsset("images/about_portrait.png")} alt="Portrait of Aarush S Garg" className="aspect-[4/5] w-full bg-background" />
        </motion.div>
        <motion.div style={{ y: textY }}>
          <MaskedHeading lines={["About Me"]} className="section-title text-olive" />
          <Reveal delay={0.12} className="about-copy space-y-4 text-base leading-relaxed text-olive">
            <p>
              Hey there! I’m Aarush S Garg, a CA Intermediate student with a serious passion for visual design. Over the last couple of years, I’ve spent my free time obsessing over digital graphics—crafting clean, eye-catching websites flyers, cool event invites, and sharp, professional slide decks with a lot of love and attention to detail.
            </p>
            <p>
              Now, I’m taking that creative energy and turning it into a service for anyone who needs design work done right. Whether you need a slick presentation for your next pitch or striking graphics to make your event pop, I’m here to help bring your ideas to life without the fuss.
            </p>
          </Reveal>
        </motion.div>
      </div>
    </section>
  );
}

function Gallery() {
  const [open, setOpen] = useState<number | null>(null);
  const [hovered, setHovered] = useState<number | null>(null);
  const reduced = useReducedMotion();
  const closeRef = useRef<HTMLButtonElement>(null);
  const tileRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const active = open === null ? undefined : gallery[open];

  useEffect(() => {
    if (open === null) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "Tab") { e.preventDefault(); closeRef.current?.focus(); }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      tileRefs.current[open]?.focus();
    };
  }, [open]);

  return (
    <section id="gallery" className="gallery-section scroll-mt-[76px] bg-blush">
      <MaskedHeading lines={["The Gallery"]} className="section-title text-center text-olive" />
      <LayoutGroup id="gallery">
      <div className="gallery-grid mx-auto grid grid-cols-2 sm:grid-cols-6" onPointerLeave={() => setHovered(null)}>
        {gallery.map((g, i) => (
          <motion.div
            key={g.label}
            initial="hidden"
            whileInView="visible"
            viewport={editorialViewport}
            transition={{ duration: reduced ? 0 : 1.1, delay: reduced ? 0 : i * 0.08, ease: luxuryEase }}
            className={`relative min-h-0 min-w-0 ${g.area}`}
          >
            <motion.div className="h-full w-full" variants={{ hidden: { clipPath: reduced ? "inset(0% 0% 0% 0%)" : "inset(100% 0% 0% 0%)" }, visible: { clipPath: "inset(0% 0% 0% 0%)" } }} transition={{ duration: reduced ? 0 : 1.1, delay: reduced ? 0 : i * 0.08, ease: luxuryEase }}>
            <MotionButton variant="tile" ref={(element) => { tileRefs.current[i] = element; }} type="button" onClick={() => setOpen(i)}
              onPointerEnter={(event) => { if (event.pointerType === "mouse") setHovered(i); }}
              animate={{ opacity: hovered !== null && hovered !== i ? 0.75 : 1 }}
              whileHover={{ scale: reduced ? 1 : 1.02 }}
              transition={{ duration: 0.6, ease: luxuryEase }}
              className="group relative h-full w-full overflow-hidden" aria-label={`Open ${g.label}`}>
            <motion.div {...(!reduced ? { layoutId: `gallery-${i}` } : {})} className="h-full w-full" variants={{ hidden: { scale: reduced ? 1 : 1.18 }, visible: { scale: 1 } }} transition={{ duration: reduced ? 0 : 1.1, delay: reduced ? 0 : i * 0.08, ease: luxuryEase }}>
            {g.src ? (
              <img src={g.src} alt={g.label} loading="lazy" className="h-full w-full object-cover" />
            ) : (
              <span className="flex h-full w-full items-center justify-center font-serif text-lg text-grey-1">{g.label}</span>
            )}
            </motion.div>
            </MotionButton>
            </motion.div>
          </motion.div>
        ))}
      </div>
      <AnimatePresence>
        {active && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={active.label}
            className="fixed inset-0 z-50 flex items-center justify-center bg-olive/90 p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
             transition={{ duration: 0.45, ease: luxuryEase }}
            onClick={() => setOpen(null)}
          >
            <Button ref={closeRef} variant="secondary" size="icon" type="button" onClick={() => setOpen(null)} aria-label="Close" className="absolute right-5 top-5 rounded-full bg-cream text-olive">
              <X className="h-5 w-5" />
            </Button>
            <motion.div
              {...(!reduced ? { layoutId: `gallery-${open}` } : {})}
              transition={{ duration: 0.6, ease: luxuryEase }}
              onClick={(e) => e.stopPropagation()}
              className="flex aspect-[4/3] w-full max-w-4xl items-center justify-center overflow-hidden bg-background"
            >
              {active.src ? (
                <img src={active.src} alt={active.label} className="h-full w-full object-contain" />
              ) : (
                <span className="font-serif text-3xl text-grey-1">{active.label}</span>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      </LayoutGroup>
    </section>
  );
}

function Contact() {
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
