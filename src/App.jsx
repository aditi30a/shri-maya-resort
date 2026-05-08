import { AnimatePresence, motion } from "framer-motion";
import {
  Award,
  CalendarCheck,
  ChevronDown,
  Crown,
  Facebook,
  Flower2,
  Gem,
  Heart,
  Instagram,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Sparkles,
  Star,
  Users,
  X
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";

const WHATSAPP_NUMBER = "918770920438";
const CALL_NUMBERS = ["8770920438", "9424323454", "6268966201"];
const ADDRESS = "Guru Pipariya near Nayara Petrol Pump, Patan, Jabalpur, Madhya Pradesh";

const heroSlides = [
  {
    title: "Where Royal Weddings Become Reality",
    text: "A cinematic luxury wedding and decor experience crafted for unforgettable celebrations.",
    image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=2200&q=85"
  },
  {
    title: "Luxury Wedding & Decor Experience",
    text: "Grand mandaps, premium lighting, elegant hospitality, and palace-inspired celebration design.",
    image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=2200&q=85"
  },
  {
    title: "A Baratghar Made For Celebration",
    text: "Spacious lawns, complete arrangements, guest comfort, and graceful event management.",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=2200&q=85"
  },
  {
    title: "Cinematic Decor For Every Ritual",
    text: "Haldi, mehendi, engagement, reception, and wedding ceremonies with luxury styling.",
    image: "https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&w=2200&q=85"
  },
  {
    title: "Grand Entries. Golden Memories.",
    text: "From bridal entry themes to smoke entry setups, every moment feels beautifully staged.",
    image: "https://images.unsplash.com/photo-1505944357431-27579db47558?auto=format&fit=crop&w=2200&q=85"
  }
];

const packages = [
  {
    name: "Intimate Wedding Experience",
    price: "₹51,000",
    intro: "Book the entire resort for your wedding at just ₹51,000.",
    details: [
      "Entire resort booking",
      "Peaceful luxury atmosphere",
      "Spacious wedding venue",
      "Elegant surroundings",
      "Perfect for intimate celebrations"
    ],
    note: "Rooms available separately for guests @ ₹1,500 per room.",
    cta: "Book Your Wedding",
    message: "Hello SHRI MAYA RESORT, I am interested in the ₹51,000 Intimate Wedding Experience package.",
    image: "https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=1200&q=85"
  },
  {
    name: "Royal Wedding Package",
    price: "₹4,99,999",
    intro: "Plan your dream royal wedding with a complete luxury package designed for unforgettable celebrations.",
    details: [
      "Food for 500 guests",
      "Premium wedding decoration",
      "Luxury guest stay",
      "Smoke entry setup",
      "Grand wedding arrangements",
      "Beautiful event setup",
      "Wedding management support"
    ],
    cta: "Explore Royal Package",
    badge: "Most Popular",
    featured: true,
    message: "Hello SHRI MAYA RESORT, I am interested in the ₹4,99,999 Royal Wedding package.",
    image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=85"
  },
  {
    name: "Grand Maharaja Wedding",
    price: "₹7,99,999",
    intro: "A complete royal wedding experience with premium arrangements and stress-free planning.",
    details: [
      "Arrangements for 1000 guests",
      "Premium catering & food",
      "Luxury decoration setup",
      "Luxury rooms & accommodation",
      "Grand bridal/groom entry",
      "Full wedding management",
      "Complete event coordination"
    ],
    note: "One wedding venue, zero stress - everything taken care of.",
    cta: "Book Grand Wedding",
    message: "Hello SHRI MAYA RESORT, I am interested in the ₹7,99,999 Grand Maharaja Wedding package.",
    image: "https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=1200&q=85"
  }
];

const events = [
  ["Weddings", "Royal mandap, varmala, grand entry, and celebration planning.", "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1000&q=85"],
  ["Engagements", "Elegant ring ceremonies with premium decor and dining.", "https://images.unsplash.com/photo-1525258946800-98cfd641d0de?auto=format&fit=crop&w=1000&q=85"],
  ["Haldi", "Bright floral concepts, comfortable seating, and joyful styling.", "https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?auto=format&fit=crop&w=1000&q=85"],
  ["Mehendi", "Colorful lounges, stage concepts, and photo-ready corners.", "https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&w=1000&q=85"],
  ["Reception", "Luxurious stage, lighting, welcome zone, and dinner experience.", "https://images.unsplash.com/photo-1513278974582-3e1b4a4fa21e?auto=format&fit=crop&w=1000&q=85"],
  ["Birthday Parties", "Premium celebrations for families, kids, and milestone nights.", "https://images.unsplash.com/photo-1464349153735-7db50ed83c84?auto=format&fit=crop&w=1000&q=85"],
  ["Corporate Events", "Refined gatherings, meetings, launches, and hospitality.", "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1000&q=85"]
];

const decor = [
  ["Royal Mandap Setups", Flower2],
  ["Floral Decoration", Sparkles],
  ["Luxury Stage Designs", Crown],
  ["Bridal Entry Themes", Heart],
  ["Palace-Style Setups", Gem],
  ["Premium Lighting Concepts", Star]
];

const gallery = [
  "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1100&q=85",
  "https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1505944357431-27579db47558?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=900&q=85"
];

const testimonials = [
  ["Aaradhya & Rohan", "The decor felt royal from the first step. Our families still talk about the entry and stage setup."],
  ["Sharma Family", "Food, rooms, decoration, and management were handled with real care. It felt premium and peaceful."],
  ["Neha Gupta", "Our mehendi and reception looked cinematic. The team understood exactly what a luxury wedding should feel like."]
];

const faqs = [
  ["Do you provide complete wedding arrangements?", "Yes. Packages can include venue, food, decor, rooms, entry setup, and event coordination depending on the selected plan."],
  ["Are rooms included in every package?", "Guest stay is included in selected packages. For the ₹51,000 resort booking, rooms are available separately at ₹1,500 per room."],
  ["Can we book for haldi, mehendi, or engagement only?", "Yes. SHRI MAYA RESORT hosts weddings, engagements, haldi, mehendi, receptions, birthdays, and corporate events."],
  ["How does the inquiry form work?", "After you submit your details, WhatsApp opens instantly with a pre-filled message. No customer database is required."]
];

const nav = ["Home", "About", "Wedding Packages", "Events", "Decor", "Gallery", "Contact Us"];

function whatsappLink(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function scrollToId(label) {
  const id = label.toLowerCase().replace(/\s+/g, "-").replace("wedding-packages", "packages").replace("contact-us", "contact");
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function SectionTitle({ eyebrow, title, text, center = false }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-120px" }}
      transition={{ duration: 0.7 }}
      className={center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}
    >
      <p className="text-xs font-bold uppercase tracking-[0.32em] text-gold">{eyebrow}</p>
      <h2 className="mt-4 font-display text-3xl font-semibold leading-tight text-white sm:text-5xl">{title}</h2>
      {text && <p className="mt-5 text-base leading-8 text-mist sm:text-lg">{text}</p>}
    </motion.div>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 border-b transition duration-500 ${scrolled ? "border-white/10 bg-[#041027]/85 shadow-royal backdrop-blur-2xl" : "border-white/5 bg-[#041027]/35 backdrop-blur-xl"}`}>
      <nav className="relative mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="hidden flex-1 items-center gap-4 text-[11px] font-bold uppercase tracking-[0.16em] text-mist xl:flex">
          {nav.slice(0, 3).map((item) => (
            <button key={item} onClick={() => scrollToId(item)} className="transition hover:text-gold">{item}</button>
          ))}
        </div>
        <button onClick={() => scrollToId("Home")} className="absolute left-1/2 -translate-x-1/2 text-center font-display text-lg font-bold tracking-[0.2em] text-white sm:text-xl">
          SHRI MAYA RESORT
        </button>
        <div className="hidden flex-1 items-center justify-end gap-4 text-[11px] font-bold uppercase tracking-[0.16em] text-mist xl:flex">
          {nav.slice(3).map((item) => (
            <button key={item} onClick={() => scrollToId(item)} className="transition hover:text-gold">{item}</button>
          ))}
        </div>
        <button type="button" aria-label="Open navigation" onClick={() => setOpen(true)} className="ml-auto rounded-full border border-white/20 p-2 text-white xl:hidden">
          <Menu size={22} />
        </button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 bg-[#041027]/98 p-6 backdrop-blur-2xl xl:hidden">
            <div className="flex items-center justify-between">
              <span className="font-display text-lg font-bold tracking-[0.18em]">SHRI MAYA RESORT</span>
              <button type="button" aria-label="Close navigation" onClick={() => setOpen(false)} className="rounded-full border border-white/15 p-2">
                <X size={22} />
              </button>
            </div>
            <div className="mt-12 grid gap-5 text-xl font-semibold">
              {nav.map((item) => (
                <button key={item} onClick={() => { setOpen(false); setTimeout(() => scrollToId(item), 80); }} className="border-b border-white/10 pb-4 text-left text-mist">
                  {item}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function Hero() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setActive((value) => (value + 1) % heroSlides.length), 10000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.img
          key={heroSlides[active].image}
          src={heroSlides[active].image}
          alt="Luxury Indian wedding decor at SHRI MAYA RESORT"
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 1.4, ease: "easeOut" }}
          className="absolute inset-0 h-full w-full object-cover"
        />
      </AnimatePresence>
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(3,10,28,0.92),rgba(4,16,39,0.68),rgba(4,16,39,0.18)),radial-gradient(circle_at_75%_45%,rgba(201,164,92,0.18),transparent_28rem)]" />
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-royal to-transparent" />
      <div className="relative mx-auto w-full max-w-7xl px-4 pb-20 pt-32 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9 }} className="max-w-4xl">
          <p className="text-xs font-bold uppercase tracking-[0.4em] text-gold">Luxury wedding decor + baratghar</p>
          <h1 className="mt-5 font-display text-4xl font-semibold leading-tight text-white sm:text-6xl lg:text-7xl">{heroSlides[active].title}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-9 text-mist">{heroSlides[active].text}</p>
          <div className="mt-9 flex flex-wrap gap-4">
            <a href={whatsappLink("Hello SHRI MAYA RESORT, I want to book a wedding at your resort.")} className="rounded-md bg-gold px-7 py-4 text-sm font-bold uppercase tracking-[0.18em] text-royal transition hover:bg-white">Book Wedding</a>
            <button onClick={() => scrollToId("Wedding Packages")} className="rounded-md border border-white/30 px-7 py-4 text-sm font-bold uppercase tracking-[0.18em] text-white transition hover:border-gold hover:text-gold">Explore Packages</button>
          </div>
        </motion.div>
        <div className="mt-14 flex gap-3">
          {heroSlides.map((slide, index) => (
            <button key={slide.title} aria-label={`Show banner ${index + 1}`} onClick={() => setActive(index)} className={`h-1.5 rounded-full transition-all ${active === index ? "w-16 bg-gold" : "w-8 bg-white/35"}`} />
          ))}
        </div>
      </div>
    </section>
  );
}

function PackageCard({ item, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.65, delay: index * 0.08 }}
      whileHover={{ y: -10 }}
      className={`group relative overflow-hidden rounded-lg border ${item.featured ? "border-gold/70 shadow-gold" : "border-white/12"} bg-white/[0.065] backdrop-blur-xl`}
    >
      {item.badge && <div className="absolute right-5 top-5 z-10 rounded-full bg-gold px-4 py-2 text-xs font-black uppercase tracking-[0.18em] text-royal">{item.badge}</div>}
      <div className="relative h-64 overflow-hidden">
        <img src={item.image} alt={item.name} className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#041027] via-[#041027]/35 to-transparent" />
      </div>
      <div className="p-6 sm:p-8">
        <p className="font-display text-4xl font-semibold text-gold">{item.price}</p>
        <h3 className="mt-3 font-display text-2xl font-semibold text-white">{item.name}</h3>
        <p className="mt-4 min-h-20 text-sm leading-7 text-mist">{item.intro}</p>
        <ul className="mt-6 grid gap-3 text-sm text-white/88">
          {item.details.map((detail) => (
            <li key={detail} className="flex gap-3"><Sparkles className="mt-0.5 shrink-0 text-gold" size={16} />{detail}</li>
          ))}
        </ul>
        {item.note && <p className="mt-6 rounded-md border border-gold/25 bg-gold/10 p-4 text-sm leading-6 text-gold">{item.note}</p>}
        <a href={whatsappLink(item.message)} className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-md bg-white px-5 py-4 text-sm font-black uppercase tracking-[0.16em] text-royal transition hover:bg-gold">
          <MessageCircle size={18} /> {item.cta}
        </a>
      </div>
    </motion.article>
  );
}

function InquiryForm() {
  const [form, setForm] = useState({ name: "", mobile: "", type: "Wedding Packages" });

  const submit = (event) => {
    event.preventDefault();
    const message = `Hello SHRI MAYA RESORT,\nMy name is ${form.name}.\nMy mobile number is ${form.mobile}.\nI am interested in your ${form.type}.`;
    window.location.href = whatsappLink(message);
  };

  return (
    <form onSubmit={submit} className="grid gap-4">
      <input required value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} className="rounded-md border border-white/12 bg-white/10 px-4 py-4 text-white outline-none placeholder:text-white/45 focus:border-gold" placeholder="Name" />
      <input required value={form.mobile} onChange={(event) => setForm({ ...form, mobile: event.target.value })} className="rounded-md border border-white/12 bg-white/10 px-4 py-4 text-white outline-none placeholder:text-white/45 focus:border-gold" placeholder="Mobile Number" inputMode="tel" />
      <select value={form.type} onChange={(event) => setForm({ ...form, type: event.target.value })} className="rounded-md border border-white/12 bg-[#102245] px-4 py-4 text-white outline-none focus:border-gold">
        <option>Wedding Packages</option>
        <option>Intimate Wedding Experience</option>
        <option>Royal Wedding Package</option>
        <option>Grand Maharaja Wedding</option>
        <option>Engagement</option>
        <option>Haldi / Mehendi</option>
        <option>Reception</option>
        <option>Birthday Party</option>
        <option>Corporate Event</option>
      </select>
      <button className="rounded-md bg-gold px-6 py-4 text-sm font-black uppercase tracking-[0.18em] text-royal transition hover:bg-white">Submit on WhatsApp</button>
    </form>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);
  const [lightbox, setLightbox] = useState(null);
  const [faq, setFaq] = useState(0);

 const mapSrc = "https://www.google.com/maps?q=Shree+Maya+Resort+and+Marriage+Lawn+Patan+Road+Guru+Pipariya+Jabalpur&z=15&output=embed";

  useEffect(() => {
    document.title = "SHRI MAYA RESORT | Luxury Wedding Resort & Baratghar";
    const timer = setTimeout(() => setLoading(false), 1100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen overflow-x-hidden bg-royal text-white">
      <AnimatePresence>
        {loading && (
          <motion.div exit={{ opacity: 0 }} transition={{ duration: 0.5 }} className="fixed inset-0 z-[100] grid place-items-center bg-[#041027]">
            <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="text-center">
              <Crown className="mx-auto text-gold" size={46} />
              <p className="mt-5 font-display text-2xl font-semibold tracking-[0.2em]">SHRI MAYA RESORT</p>
              <div className="mx-auto mt-6 h-1 w-48 overflow-hidden rounded-full bg-white/10">
                <motion.div initial={{ x: "-100%" }} animate={{ x: "100%" }} transition={{ repeat: Infinity, duration: 1.2, ease: "easeInOut" }} className="h-full w-1/2 bg-gold" />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Navbar />
      <Hero />

      <section id="about" className="royal-section px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div className="relative">
            <img src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1200&q=85" alt="Premium wedding venue" className="aspect-[4/5] w-full rounded-lg object-cover shadow-royal" />
            <div className="absolute -bottom-8 right-6 max-w-xs rounded-lg border border-gold/30 bg-[#06142f]/90 p-6 shadow-gold backdrop-blur-xl">
              <p className="font-display text-3xl text-gold">Royal hospitality</p>
              <p className="mt-2 text-sm leading-6 text-mist">Owners: Shrikant Pachori and Pranav Pachori</p>
            </div>
          </div>
          <div>
            <SectionTitle eyebrow="About the resort" title="Luxury wedding venue, decor expertise, and stress-free event management in one destination." text="SHRI MAYA RESORT brings together spacious baratghar facilities, elegant wedding arrangements, premium decor concepts, guest stay options, and thoughtful event support for celebrations that feel royal from arrival to farewell." />
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {[["500+", "Guest royal package"], ["1000", "Grand wedding capacity"], ["3", "Signature packages"], ["24/7", "Celebration support"]].map(([value, label]) => (
                <div key={label} className="rounded-lg border border-white/10 bg-white/[0.06] p-6">
                  <p className="font-display text-4xl font-semibold text-gold">{value}</p>
                  <p className="mt-2 text-sm uppercase tracking-[0.18em] text-mist">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="packages" className="bg-[#071735] px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionTitle center eyebrow="Main highlight" title="Wedding packages designed like a royal celebration, priced with clarity." text="Choose an intimate resort booking, a full royal package, or a grand maharaja wedding with complete coordination." />
          <div className="mt-14 grid gap-7 lg:grid-cols-3">
            {packages.map((item, index) => <PackageCard key={item.name} item={item} index={index} />)}
          </div>
        </div>
      </section>

      <section id="events" className="royal-section px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionTitle eyebrow="Events" title="Every celebration receives the same premium, cinematic treatment." />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {events.map(([name, text, image], index) => (
              <motion.article key={name} initial={{ opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.04 }} className="group overflow-hidden rounded-lg border border-white/10 bg-white/[0.06]">
                <img src={image} alt={name} className="h-56 w-full object-cover transition duration-700 group-hover:scale-110" />
                <div className="p-5">
                  <h3 className="font-display text-2xl font-semibold">{name}</h3>
                  <p className="mt-3 text-sm leading-6 text-mist">{text}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section id="decor" className="relative overflow-hidden bg-[#071735] px-4 py-24 sm:px-6 lg:px-8">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(126,34,52,0.22),transparent_24rem),radial-gradient(circle_at_80%_45%,rgba(201,164,92,0.16),transparent_30rem)]" />
        <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <SectionTitle eyebrow="Decor showcase" title="Mandaps, florals, stages, entries, lighting, and palace-style wedding worlds." text="The decor language is royal, polished, and photo-ready: soft gold highlights, floral installations, dramatic lighting, graceful entry paths, and elegant stage concepts built for premium Indian wedding rituals." />
          <div className="grid gap-4 sm:grid-cols-2">
            {decor.map(([name, Icon]) => (
              <motion.div key={name} whileHover={{ y: -6 }} className="rounded-lg border border-white/10 bg-white/[0.07] p-6 backdrop-blur-xl">
                <Icon className="text-gold" size={28} />
                <h3 className="mt-5 font-display text-2xl font-semibold">{name}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="gallery" className="royal-section px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionTitle center eyebrow="Gallery" title="A cinematic glimpse of wedding moods, decor textures, and celebration spaces." />
          <div className="masonry mt-12">
            {gallery.map((image, index) => (
              <button key={image} onClick={() => setLightbox(image)} className="masonry-item group block w-full overflow-hidden rounded-lg border border-white/10 bg-white/[0.04]">
                <img src={image} alt={`SHRI MAYA RESORT wedding gallery ${index + 1}`} className={`w-full object-cover transition duration-700 group-hover:scale-105 ${index % 3 === 0 ? "h-96" : "h-72"}`} />
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#071735] px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionTitle center eyebrow="Testimonials" title="Families remember the celebration. Couples remember the feeling." />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {testimonials.map(([name, quote]) => (
              <motion.article key={name} whileHover={{ y: -6 }} className="rounded-lg border border-white/10 bg-white/[0.07] p-7 shadow-royal backdrop-blur-xl">
                <div className="flex gap-1 text-gold">{Array.from({ length: 5 }).map((_, index) => <Star key={index} size={18} fill="currentColor" />)}</div>
                <p className="mt-6 leading-8 text-mist">"{quote}"</p>
                <p className="mt-6 font-display text-xl text-white">{name}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="royal-section px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionTitle eyebrow="FAQ" title="Clear answers before you plan the celebration." />
          <div className="grid gap-4">
            {faqs.map(([question, answer], index) => (
              <div key={question} className="rounded-lg border border-white/10 bg-white/[0.06]">
                <button onClick={() => setFaq(faq === index ? -1 : index)} className="flex w-full items-center justify-between gap-4 p-5 text-left font-semibold">
                  {question}
                  <ChevronDown className={`shrink-0 text-gold transition ${faq === index ? "rotate-180" : ""}`} />
                </button>
                <AnimatePresence>
                  {faq === index && (
                    <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden px-5 pb-5 leading-7 text-mist">
                      {answer}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="bg-[#071735] px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <SectionTitle eyebrow="Contact us" title="Send your inquiry instantly on WhatsApp." text="Enter your name, mobile number, and event type. The website opens WhatsApp with your details filled in, so the conversation starts immediately." />
            <div className="mt-8 grid gap-4 text-mist">
              <p className="flex gap-3"><MapPin className="shrink-0 text-gold" />{ADDRESS}</p>
              <p className="flex gap-3"><Award className="shrink-0 text-gold" />Owners: Shrikant Pachori, Pranav Pachori</p>
              <p className="flex gap-3"><Users className="shrink-0 text-gold" />Wedding venue, baratghar, decor, catering, guest stay, and event management.</p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              {CALL_NUMBERS.map((number) => (
                <a key={number} href={`tel:${number}`} className="inline-flex items-center gap-2 rounded-md border border-white/15 px-5 py-3 font-semibold text-white transition hover:border-gold hover:text-gold"><Phone size={18} /> {number}</a>
              ))}
            </div>
          </div>
          <div className="rounded-lg border border-white/10 bg-white/[0.07] p-6 shadow-royal backdrop-blur-xl sm:p-8">
           <InquiryForm />

<a
  href="https://maps.app.goo.gl/ytZH9d5XgtinisWL8"
  target="_blank"
  rel="noopener noreferrer"
  className="mt-6 inline-flex items-center justify-center rounded-md bg-gold px-5 py-3 text-sm font-bold uppercase tracking-[0.15em] text-royal transition hover:bg-white"
>
  Open in Maps
</a>

<iframe
  title="SHRI MAYA RESORT location"
  src={mapSrc}
  loading="lazy"
  className="mt-6 h-72 w-full rounded-lg border-0"
/>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-[#041027] px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.2fr_0.8fr_1fr]">
          <div>
            <h2 className="font-display text-2xl font-semibold tracking-[0.18em]">SHRI MAYA RESORT</h2>
            <p className="mt-4 max-w-md leading-7 text-mist">A premium luxury wedding resort and baratghar for royal Indian weddings, grand decor, and elegant family celebrations.</p>
            <div className="mt-6 flex gap-3">
              <a aria-label="Instagram" href="https://instagram.com" className="rounded-full border border-white/15 p-3 text-gold transition hover:bg-gold hover:text-royal"><Instagram size={18} /></a>
              <a aria-label="Facebook" href="https://facebook.com" className="rounded-full border border-white/15 p-3 text-gold transition hover:bg-gold hover:text-royal"><Facebook size={18} /></a>
              <a aria-label="WhatsApp" href={whatsappLink("Hello SHRI MAYA RESORT, I want to know more about your wedding resort.")} className="rounded-full border border-white/15 p-3 text-gold transition hover:bg-gold hover:text-royal"><MessageCircle size={18} /></a>
            </div>
          </div>
          <div>
            <h3 className="font-semibold uppercase tracking-[0.2em] text-gold">Navigation</h3>
            <div className="mt-5 grid gap-3 text-sm text-mist">
              {nav.map((item) => <button key={item} onClick={() => scrollToId(item)} className="text-left transition hover:text-white">{item}</button>)}
            </div>
          </div>
          <div>
            <h3 className="font-semibold uppercase tracking-[0.2em] text-gold">Contact</h3>
            <div className="mt-5 grid gap-3 text-sm leading-7 text-mist">
              <p>{ADDRESS}</p>
              <p>Shrikant Pachori | Pranav Pachori</p>
              <p>{CALL_NUMBERS.join(" / ")}</p>
            </div>
          </div>
        </div>
        <p className="mx-auto mt-10 max-w-7xl border-t border-white/10 pt-6 text-center text-xs text-mist">Copyright © 2026 SHRI MAYA RESORT. All rights reserved.</p>
      </footer>

      <a href={whatsappLink("Hello SHRI MAYA RESORT, I want to inquire about your wedding packages.")} className="fixed bottom-5 right-5 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-2xl transition hover:scale-105" aria-label="Chat on WhatsApp">
        <MessageCircle size={26} />
      </a>

      <AnimatePresence>
        {lightbox && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setLightbox(null)} className="fixed inset-0 z-[80] grid place-items-center bg-black/90 p-4">
            <button aria-label="Close image preview" className="absolute right-5 top-5 rounded-full border border-white/20 p-3 text-white"><X /></button>
            <img src={lightbox} alt="Expanded wedding gallery preview" className="max-h-[88vh] w-full max-w-5xl rounded-lg object-contain" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
