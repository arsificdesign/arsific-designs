import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion } from "framer-motion";
import digital from "@/assets/service_digital.png.asset.json";
import printables from "@/assets/service_printables.png.asset.json";
import websites from "@/assets/service_websites.png.asset.json";
import { MaskedHeading } from "./MaskedHeading";
import { luxuryEase, editorialViewport } from "@/lib/motion";

const cards = [
  { title: "Digital", text: "Polish your brand with presentations, infographics and knowledge posts", img: digital.url, hash: "digital" },
  { title: "Printables", text: "Custom invites, flyers, and keepsakes designed to mark special moments", img: printables.url, hash: "printables" },
  { title: "Websites", text: "Responsive informational website design tailored to your brand", img: websites.url, hash: "websites" },
];

export function OurServices() {
  const reduced = useReducedMotion();
  return (
    <section className="services-overview bg-cream text-center">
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
          >
            <Link
              to="/services"
              hash={c.hash}
              className="block overflow-hidden bg-olive text-left"
            >
              <div className="aspect-square overflow-hidden">
                <motion.img
                  src={c.img}
                  alt={`${c.title} design work`}
                  loading="lazy"
                  variants={{ hover: { scale: reduced ? 1 : 1.05 } }}
                  transition={{ duration: 0.6, ease: luxuryEase }}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="service-card-copy">
                <h3 className="font-serif text-2xl text-cream">{c.title}</h3>
                <p className="mt-1 text-base leading-relaxed text-chartreuse">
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
