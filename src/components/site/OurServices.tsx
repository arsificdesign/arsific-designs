import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion } from "framer-motion";
import digital from "@/assets/service_digital.png.asset.json";
import printables from "@/assets/service_printables.png.asset.json";
import websites from "@/assets/service_websites.png.asset.json";
import { MaskedHeading } from "./MaskedHeading";
import { luxuryEase, editorialViewport } from "@/lib/motion";
import { ArrowUpRight } from "lucide-react";

const cards = [
  { title: "Digital", text: "Polish your brand with presentations, infographics and knowledge posts", img: digital.url, hash: "digital" },
  { title: "Printables", text: "Custom invites, flyers, and keepsakes designed to mark special moments", img: printables.url, hash: "printables" },
  { title: "Websites", text: "Responsive informational website design tailored to your brand", img: websites.url, hash: "websites" },
];

export function OurServices({ canvas = false }: { canvas?: boolean }) {
  const reduced = useReducedMotion();
  return (
    <section className={`services-overview text-center ${canvas ? "services-overview-canvas mx-auto rounded-2xl bg-cream/90 shadow-canvas backdrop-blur-md" : "bg-cream"}`}>
      <MaskedHeading lines={["Our Services"]} className="section-title text-olive" />
      <p className="mt-4 text-base text-olive">Art crafted with care, right down to the last pixel</p>
      <div className="service-grid mx-auto grid sm:grid-cols-3">
        {cards.map((c, i) => (
          <motion.div
            key={c.title}
            initial={{ opacity: reduced ? 1 : 0, y: reduced ? 0 : 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={editorialViewport}
            transition={{ duration: reduced ? 0 : 0.85, delay: reduced ? 0 : i * 0.12, ease: luxuryEase }}
            whileHover="hover"
            whileFocus="hover"
            className="h-full"
          >
            <Link
              to="/services"
              hash={c.hash}
              className="flex h-full flex-col overflow-hidden bg-olive text-left"
            >
              <div className="aspect-square overflow-hidden">
                <motion.img
                  src={c.img}
                  alt={`${c.title} design work`}
                  loading="lazy"
                  initial={{ scale: 1 }}
                  variants={{ hover: { scale: reduced ? 1 : 1.07 } }}
                  transition={{ duration: 0.7, ease: luxuryEase }}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="service-card-copy flex flex-1 flex-col">
                <div className="flex items-center justify-between overflow-hidden">
                  <h3 className="font-serif text-2xl text-cream">{c.title}</h3>
                  <motion.span aria-hidden="true" initial={{ x: -12, opacity: 0 }} variants={{ hover: { x: 0, opacity: 1 } }} transition={{ duration: reduced ? 0 : 0.45, ease: luxuryEase }} className="text-chartreuse"><ArrowUpRight className="h-5 w-5" /></motion.span>
                </div>
                <motion.div aria-hidden="true" className="mt-2 h-px origin-left bg-chartreuse/60" initial={{ scaleX: 0 }} variants={{ hover: { scaleX: 1 } }} transition={{ duration: reduced ? 0 : 0.6, ease: luxuryEase }} />
                <p className="mt-1 flex-1 text-base leading-relaxed text-chartreuse">
                  {c.hash === "websites" ? (
                    <>
                      <span className="block">Responsive informational</span>
                      <span className="block">website design tailored</span>
                      <span className="block">to your brand</span>
                    </>
                  ) : c.text}
                </p>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
