import { createFileRoute, Link } from "@tanstack/react-router";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect, useState, type FormEvent, type MouseEvent } from "react";
import { X } from "lucide-react";
import hero from "@/assets/hero_paint.jpg.asset.json";
import portrait from "@/assets/about_portrait.png.asset.json";
import { OurServices } from "@/components/site/OurServices";
import { Reveal } from "@/components/site/Reveal";
import { buildMailto } from "@/lib/mailto";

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
  { label: "Gallery 1", area: "md:col-start-1 md:row-span-2" },
  { label: "Gallery 2", area: "md:col-start-2 md:row-span-2" },
  { label: "Gallery 3", area: "md:col-span-2 md:col-start-3 md:row-start-1" },
  { label: "Gallery 4", area: "md:col-span-2 md:col-start-5 md:row-start-1" },
  { label: "Gallery 5", area: "md:col-start-3 md:row-start-2" },
  { label: "Gallery 6", area: "md:col-span-3 md:col-start-4 md:row-start-2" },
];

function Index() {
  return (
    <main>
      <Hero />
      <OurServices />
      <About />
      <Gallery />
      <Contact />
    </main>
  );
}

function Hero() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const sy = useSpring(my, { stiffness: 60, damping: 20 });
  const tx = useTransform(sx, (v) => v * -18);
  const ty = useTransform(sy, (v) => v * -18);

  const onMove = (e: MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  return (
    <section id="top" onMouseMove={onMove} className="relative flex h-[78vh] min-h-[460px] scroll-mt-14 items-center justify-center overflow-hidden bg-olive">
      <motion.div
        className="absolute inset-0"
        initial={{ clipPath: "circle(0% at 50% 55%)" }}
        animate={{ clipPath: "circle(150% at 50% 55%)" }}
        transition={{ duration: 1.8, ease: [0.65, 0, 0.35, 1] }}
      >
        <motion.img
          src={hero.url}
          alt=""
          fetchPriority="high"
          style={{ x: tx, y: ty }}
          className="absolute -inset-6 h-[calc(100%+3rem)] w-[calc(100%+3rem)] max-w-none object-cover"
        />
        <div className="absolute inset-0 bg-olive/25" />
      </motion.div>
      <div className="relative px-6 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif text-5xl text-white drop-shadow-lg sm:text-7xl md:text-8xl"
        >
          Arsific Designs
        </motion.h1>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.5, duration: 0.7 }}>
          <Link
            to="/services"
            className="group relative mt-8 inline-flex overflow-hidden rounded-full bg-chartreuse px-7 py-2.5 text-[11px] font-bold tracking-[0.3em] text-olive"
          >
            <span className="absolute inset-0 origin-left scale-x-0 bg-olive transition-transform duration-500 ease-out group-hover:scale-x-100" style={{ borderRadius: "40% 60% 55% 45% / 60% 40% 60% 40%" }} />
            <span className="relative transition-colors duration-500 group-hover:text-chartreuse">EXPLORE SERVICES</span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="bg-chartreuse px-6 py-20">
      <div className="mx-auto grid max-w-5xl items-start gap-10 md:grid-cols-[260px_1fr]">
        <Reveal>
          <div className="mx-auto aspect-[4/5] w-full max-w-[260px] overflow-hidden bg-white shadow-xl">
            <img src={portrait.url} alt="Portrait of Aarush S Garg" loading="lazy" className="h-full w-full object-cover" />
          </div>
        </Reveal>
        <Reveal delay={0.15}>
          <h2 className="font-serif text-5xl text-olive sm:text-6xl">About Me</h2>
          <div className="mt-6 space-y-4 text-sm leading-relaxed text-black">
            <p>
              Hey there! I’m Aarush S Garg, a CA Intermediate student with a serious passion for visual design. Over the last couple of years, I’ve spent my free time obsessing over digital graphics—crafting clean, eye-catching websites flyers, cool event invites, and sharp, professional slide decks with a lot of love and attention to detail.
            </p>
            <p>
              Now, I’m taking that creative energy and turning it into a service for anyone who needs design work done right. Whether you need a slick presentation for your next pitch or striking graphics to make your event pop, I’m here to help bring your ideas to life without the fuss.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Gallery() {
  const [open, setOpen] = useState<number | null>(null);
  const active = open === null ? undefined : gallery[open];

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <section id="gallery" className="scroll-mt-14 bg-blush px-6 py-20">
      <Reveal className="text-center">
        <h2 className="font-serif text-5xl text-olive sm:text-6xl">The Gallery</h2>
      </Reveal>
      <div className="mx-auto mt-12 grid max-w-5xl auto-rows-[160px] grid-cols-2 gap-3 md:grid-cols-6 md:grid-rows-[200px_200px]">
        {gallery.map((g, i) => (
          <motion.button
            key={g.label}
            type="button"
            onClick={() => setOpen(i)}
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className={`group relative overflow-hidden bg-white shadow-md ${g.area}`}
            aria-label={`Open ${g.label}`}
          >
            {g.src ? (
              <img src={g.src} alt={g.label} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
            ) : (
              <span className="flex h-full w-full items-center justify-center font-serif text-lg text-grey-1 transition-colors group-hover:text-olive">{g.label}</span>
            )}
          </motion.button>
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
            onClick={() => setOpen(null)}
          >
            <button type="button" onClick={() => setOpen(null)} aria-label="Close" className="absolute right-5 top-5 rounded-full bg-cream p-2 text-olive">
              <X className="h-5 w-5" />
            </button>
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              onClick={(e) => e.stopPropagation()}
              className="flex aspect-[4/3] w-full max-w-4xl items-center justify-center overflow-hidden bg-white"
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
    </section>
  );
}

function Contact() {
  const [msg, setMsg] = useState("");
  const [error, setError] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!msg.trim()) {
      setError(true);
      return;
    }
    setError(false);
    window.location.href = buildMailto(msg);
  };

  return (
    <section id="contact" className="scroll-mt-14 bg-olive px-6 py-24 text-center">
      <Reveal>
        <h2 className="font-serif text-5xl leading-tight text-cream sm:text-7xl">
          Design is better
          <br />
          when it shines
        </h2>
        <p className="mt-6 text-sm text-white">Let’s collaborate to bring your brand vision to life</p>
        <form onSubmit={submit} noValidate className="mx-auto mt-6 flex max-w-md flex-col items-center gap-3 sm:flex-row">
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
          <button type="submit" className="rounded-full bg-chartreuse px-6 py-2 text-[11px] font-bold tracking-[0.3em] text-olive transition-colors hover:bg-khaki">
            SUBMIT
          </button>
        </form>
        <p aria-live="polite" className="mt-3 h-4 text-xs text-khaki">
          {error ? "Please write a short message before submitting." : ""}
        </p>
      </Reveal>
    </section>
  );
}
