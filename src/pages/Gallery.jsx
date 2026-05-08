import { X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import SectionHeader from "../components/SectionHeader.jsx";
import { api } from "../lib/api.js";
import { demoGallery, imageOf } from "../lib/resortData.js";

const categories = ["all", "weddings", "rooms", "events", "dining", "resort"];

export default function Gallery() {
  const [items, setItems] = useState(demoGallery);
  const [category, setCategory] = useState("all");
  const [active, setActive] = useState(null);

  useEffect(() => {
    document.title = "Gallery | SHRI MAYA RESORT";
    api.get("/api/resort/gallery").then(({ data }) => data.length && setItems(data)).catch(() => {});
  }, []);

  const filtered = useMemo(() => (category === "all" ? items : items.filter((item) => item.category === category)), [items, category]);

  return (
    <main className="royal-section pt-28">
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeader center eyebrow="Gallery" title="Weddings, rooms, events, dining, and resort moments" />
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {categories.map((item) => (
            <button key={item} onClick={() => setCategory(item)} className={`rounded-full px-4 py-2 text-sm font-semibold capitalize ${category === item ? "bg-gold text-royal" : "border border-white/15 text-mist"}`}>
              {item}
            </button>
          ))}
        </div>
        <div className="masonry mt-12">
          {filtered.map((item) => (
            <button key={item._id} onClick={() => setActive(item)} className="masonry-item group block w-full overflow-hidden rounded-lg text-left">
              <img className="w-full object-cover transition duration-700 group-hover:scale-105" src={imageOf(item)} alt={item.title} />
            </button>
          ))}
        </div>
      </section>
      {active && (
        <div className="fixed inset-0 z-[60] grid place-items-center bg-black/85 p-4">
          <button aria-label="Close lightbox" onClick={() => setActive(null)} className="absolute right-5 top-5 rounded-full border border-white/20 p-3"><X /></button>
          <img className="max-h-[82vh] max-w-[92vw] rounded-lg object-contain" src={imageOf(active)} alt={active.title} />
        </div>
      )}
    </main>
  );
}
