import { motion } from "framer-motion";
import SectionHeader from "../components/SectionHeader.jsx";

export default function About() {
  document.title = "About Us | SHRI MAYA RESORT";
  return (
    <main className="royal-section pt-28">
      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <SectionHeader eyebrow="Our story" title="A royal resort made for meaningful celebrations" text="SHRI MAYA RESORT brings together elegant lawns, premium rooms, refined dining, and a hospitality team that understands Indian celebrations in detail." />
          <div className="mt-8 grid gap-5 text-mist">
            <p className="leading-8">Our resort was created for families who want a complete celebration destination: beautiful rituals by day, grand receptions by night, and calm luxury stays in between.</p>
            <p className="leading-8">From wedding planning to corporate retreats, we focus on thoughtful service, graceful spaces, and smooth event coordination.</p>
          </div>
        </div>
        <motion.img initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="h-[560px] w-full rounded-lg object-cover shadow-royal" src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1300&q=85" alt="Luxury resort entrance" />
      </section>
      <section className="mx-auto grid max-w-7xl gap-6 px-4 pb-20 sm:px-6 md:grid-cols-3 lg:px-8">
        {[
          ["Vision", "To become a preferred destination for royal weddings, celebrations, and premium resort stays."],
          ["Mission", "To deliver elegant experiences with dependable planning, warm service, and memorable hospitality."],
          ["Luxury Experience", "Royal-blue interiors, curated catering, polished event flow, and spaces designed for photography."]
        ].map(([title, text]) => (
          <article key={title} className="glass rounded-lg p-7">
            <h3 className="font-display text-2xl font-bold text-gold">{title}</h3>
            <p className="mt-4 leading-8 text-mist">{text}</p>
          </article>
        ))}
      </section>
    </main>
  );
}
