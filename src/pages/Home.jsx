import { motion } from "framer-motion";
import { CalendarDays, Crown, Gem, MapPin } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import InquiryModal from "../components/InquiryModal.jsx";
import PackageCard from "../components/PackageCard.jsx";
import SectionHeader from "../components/SectionHeader.jsx";
import { api } from "../lib/api.js";
import { demoEvents, demoGallery, demoHome, demoPackages, demoRooms, demoTestimonials, imageOf } from "../lib/resortData.js";

export default function Home() {
  const [content, setContent] = useState({ home: demoHome, packages: demoPackages, events: demoEvents, rooms: demoRooms, gallery: demoGallery, testimonials: demoTestimonials });
  const [inquiry, setInquiry] = useState(null);

  useEffect(() => {
    document.title = "SHRI MAYA RESORT | Luxury Wedding Resort";
    api.get("/api/resort/content").then(({ data }) => {
      setContent({
        home: data.home || demoHome,
        packages: data.packages?.length ? data.packages : demoPackages,
        events: data.events?.length ? data.events : demoEvents,
        rooms: data.rooms?.length ? data.rooms : demoRooms,
        gallery: data.gallery?.length ? data.gallery : demoGallery,
        testimonials: data.testimonials?.length ? data.testimonials : demoTestimonials
      });
    }).catch(() => {});
  }, []);

  const { home, packages, events, gallery, testimonials } = content;

  return (
    <main>
      <section className="relative flex min-h-screen items-center overflow-hidden">
        <img className="absolute inset-0 h-full w-full object-cover" src={home.heroImage || demoHome.heroImage} alt="SHRI MAYA RESORT wedding venue" />
        <div className="absolute inset-0 bg-gradient-to-r from-royal via-royal/70 to-royal/25" />
        <div className="relative mx-auto w-full max-w-7xl px-4 pb-16 pt-32 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.35em] text-gold">Luxury destination wedding resort</p>
            <h1 className="mt-5 font-display text-5xl font-bold leading-tight text-white sm:text-7xl">{home.heroTitle}</h1>
            <p className="mt-6 max-w-2xl text-lg leading-9 text-mist">{home.heroSubtitle}</p>
            <div className="mt-9 flex flex-wrap gap-4">
              <button onClick={() => setInquiry({ interest: "Royal Wedding Package", type: "package" })} className="rounded-md bg-gold px-7 py-4 font-bold uppercase tracking-[0.18em] text-royal transition hover:bg-white">
                Book Now
              </button>
              <Link to="/wedding-packages" className="rounded-md border border-white/25 px-7 py-4 font-bold uppercase tracking-[0.18em] text-white transition hover:border-gold hover:text-gold">
                View Weddings
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="royal-section px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <SectionHeader eyebrow="Wedding spotlight" title={home.weddingPromoTitle || demoHome.weddingPromoTitle} text={home.weddingPromoText || demoHome.weddingPromoText} />
          <div className="grid gap-4 sm:grid-cols-2">
            {(home.highlights?.length ? home.highlights : demoHome.highlights).map((item, index) => (
              <motion.div whileHover={{ y: -6 }} key={item.label} className="glass rounded-lg p-6">
                {[Crown, Gem, CalendarDays, MapPin][index % 4] && (() => {
                  const Icon = [Crown, Gem, CalendarDays, MapPin][index % 4];
                  return <Icon className="text-gold" size={28} />;
                })()}
                <p className="mt-5 font-display text-4xl font-bold">{item.value}</p>
                <p className="mt-1 font-semibold text-white">{item.label}</p>
                <p className="mt-2 text-sm leading-6 text-mist">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#071735] px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader center eyebrow="Featured packages" title="Royal wedding packages crafted for unforgettable celebrations" text="Dynamic pricing and details can be managed from the admin dashboard." />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {packages.slice(0, 3).map((item) => <PackageCard key={item._id} item={item} onInquiry={(interest, type) => setInquiry({ interest, type })} />)}
          </div>
        </div>
      </section>

      <section className="royal-section px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader eyebrow="Resort highlights" title="Celebrations, stays, dining, and calm hospitality in one estate" />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {events.slice(0, 3).map((event) => (
              <Link to="/events" key={event._id} className="group overflow-hidden rounded-lg border border-white/12 bg-white/[0.06]">
                <img className="h-64 w-full object-cover transition duration-700 group-hover:scale-110" src={imageOf(event)} alt={event.title} />
                <div className="p-6">
                  <h3 className="font-display text-2xl font-bold">{event.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-mist">{event.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#071735] px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader center eyebrow="Guest voices" title="Loved by couples, families, and event planners" />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {testimonials.map((item) => (
              <article key={item._id} className="glass rounded-lg p-6">
                <p className="text-gold">{"★".repeat(item.rating || 5)}</p>
                <p className="mt-5 leading-8 text-mist">“{item.quote}”</p>
                <p className="mt-6 font-semibold">{item.name}</p>
                <p className="text-sm text-gold">{item.occasion}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="royal-section px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeader eyebrow="Gallery preview" title="A glimpse of the estate" />
            <Link to="/gallery" className="text-sm font-bold uppercase tracking-[0.2em] text-gold">View Full Gallery</Link>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {gallery.slice(0, 4).map((item) => (
              <img key={item._id} className="h-72 w-full rounded-lg object-cover" src={imageOf(item)} alt={item.title} />
            ))}
          </div>
        </div>
      </section>

      <InquiryModal open={Boolean(inquiry)} interest={inquiry?.interest} type={inquiry?.type} onClose={() => setInquiry(null)} />
    </main>
  );
}
