import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { editorialViewport, luxuryEase } from "@/lib/motion";
import { createFileRoute } from "@tanstack/react-router";
import { Contact } from "@/components/site/Contact";
import { OurServices } from "@/components/site/OurServices";
import { Reveal } from "@/components/site/Reveal";
import { MaskedHeading } from "@/components/site/MaskedHeading";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Arsific Designs" },
      { name: "description", content: "Digital design, printables and websites by Arsific Designs." },
      { property: "og:title", content: "Services — Arsific Designs" },
      { property: "og:description", content: "Digital design, printables and websites by Arsific Designs." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Services,
});

const sections = [
  {
    id: "digital",
    bg: "bg-pale",
    title: "Digital",
    subtitle: "Polish your brand with presentations, infographics and knowledge posts",
    tags: ["PRESENTATION", "INFOGRAPHICS", "KNOWLEDGE POSTS"],
    body: [
      "Great ideas deserve visuals that make people stop and pay attention. I offer digital design services focused on turning complex information into clean, memorable graphics. From high-stakes business presentations and sleek business cards to clear infographics and engaging informational social media posts, every detail is built for clarity and impact.",
      "Skip the generic templates and scattered branding. Let’s work together to give your business, project, or content a sharp, cohesive look that communicates your message effortlessly.",
    ],
  },
  {
    id: "printables",
    bg: "bg-blush",
    title: "Printables",
    subtitle: "Custom invites, flyers, and keepsakes designed to mark special moments",
    tags: ["INVITES", "FLYERS", "KEEPSAKES"],
    body: [
      "Life’s biggest milestones deserve more than a generic template. I create custom invites, flyers, and keepsakes designed to capture the exact mood of your special moments. From elegant wedding suites and lively birthday invitations to thoughtful event programs and memorable party favors, every piece is crafted with care.",
      "Tell me your vision, and I’ll bring it to life with personalized typography, colors, and layouts. Whether you need print-ready files or digital designs, you’ll get polished, one-of-a-kind pieces that set the tone and leave a lasting impression on your guests.",
    ],
  },
  {
    id: "websites",
    bg: "bg-chartreuse",
    title: "Websites",
    subtitle: "Polish your brand with presentations, business cards, info posts and thumbnails",
    tags: ["BROCHURE", "CATALOGUE", "PORTFOLIO"],
    body: [
      "Your online presence should work just as hard as you do. I design clean, responsive brochure, catalogue, and portfolio websites tailored to showcase what you offer without the clutter. From sleek service overviews and organized product galleries to standout creative portfolios, every layout is built for clarity and effortless navigation.",
      "Share your content and vision, and I’ll handle the structure, visual polish, and technical setup. You’ll get a custom, launch-ready site that looks great on every screen and turns casual visitors into serious inquiries.",
    ],
  },
];

function Services() {
  return (
    <main className="bg-chartreuse">
      <OurServices />
      {sections.map((s, i) => <ServiceBand key={s.id} section={s} overlap={i < sections.length - 1} />)}
      <Contact />
    </main>
  );
}

function ServiceBand({ section: s, overlap = false }: { section: (typeof sections)[number]; overlap?: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const progress = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  const y = useTransform(progress, [0, 1], reduced ? [0, 0] : [0, -32]);
  return (
    <motion.section ref={ref} id={s.id} style={{ y }} className={`service-detail relative scroll-mt-[76px] ${reduced || !overlap ? "" : "-mb-8"} ${s.bg}`}>
      <div className="service-detail-inner mx-auto text-center text-olive">
        <MaskedHeading lines={[s.title]} className="section-title" />
        <p className="mx-auto mt-4 max-w-md text-base">{s.subtitle}</p>
        <motion.div initial="hidden" whileInView="visible" viewport={editorialViewport} className="service-tags flex flex-col items-center gap-y-2 text-[11px] font-medium text-olive-mid sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-10">
          {s.tags.map((tag, i) => (
            <span key={tag} className="flex items-center gap-4 overflow-hidden sm:gap-10">
              {i > 0 && <span aria-hidden="true" className="hidden text-olive-muted sm:inline">|</span>}
              <motion.span variants={{ hidden: { x: reduced ? 0 : -24, opacity: reduced ? 1 : 0 }, visible: { x: 0, opacity: 1 } }} transition={{ duration: reduced ? 0 : 0.8, delay: reduced ? 0 : i * 0.12, ease: luxuryEase }}>{tag}</motion.span>
            </span>
          ))}
        </motion.div>
        <Reveal delay={0.1} className="service-body space-y-5 text-left text-base leading-relaxed">
          {s.body.map(p => <p key={p.slice(0, 20)}>{p}</p>)}
        </Reveal>
      </div>
    </motion.section>
  );
}
