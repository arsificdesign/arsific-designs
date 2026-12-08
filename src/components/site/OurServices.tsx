import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import digital from "@/assets/service_digital.png.asset.json";
import printables from "@/assets/service_printables.png.asset.json";
import websites from "@/assets/service_websites.png.asset.json";
import { Reveal } from "./Reveal";

const cards = [
  { title: "Digital", text: "Polish your brand with presentations, infographics and knowledge posts", img: digital.url, hash: "digital" },
  { title: "Printables", text: "Custom invites, flyers, and keepsakes designed to mark special moments", img: printables.url, hash: "printables" },
  { title: "Websites", text: "Responsive informational website design tailored to your brand", img: websites.url, hash: "websites" },
];

export function OurServices() {
  return (
    <section className="bg-cream px-6 py-20 text-center">
      <Reveal>
        <h2 className="font-serif text-5xl text-olive sm:text-6xl">Our Services</h2>
        <p className="mt-3 text-sm text-black/80">Art crafted with care, right down to the last pixel</p>
      </Reveal>
      <div className="mx-auto mt-12 grid max-w-4xl gap-8 sm:grid-cols-3">
        {cards.map((c, i) => (
          <motion.div
            key={c.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -8 }}
          >
            <Link
              to="/services"
              hash={c.hash}
              className="group block overflow-hidden bg-olive text-left shadow-lg transition-shadow hover:shadow-2xl"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={c.img}
                  alt={`${c.title} design work`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="px-5 py-4">
                <h3 className="font-serif text-xl text-cream">{c.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-chartreuse">{c.text}</p>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
