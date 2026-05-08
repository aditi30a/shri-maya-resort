import { useEffect, useState } from "react";
import InquiryModal from "../components/InquiryModal.jsx";
import PackageCard from "../components/PackageCard.jsx";
import SectionHeader from "../components/SectionHeader.jsx";
import { api } from "../lib/api.js";
import { demoPackages } from "../lib/resortData.js";

export default function WeddingPackages() {
  const [packages, setPackages] = useState(demoPackages);
  const [inquiry, setInquiry] = useState(null);

  useEffect(() => {
    document.title = "Wedding Packages | SHRI MAYA RESORT";
    api.get("/api/resort/packages").then(({ data }) => data.length && setPackages(data)).catch(() => {});
  }, []);

  return (
    <main className="royal-section pt-28">
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeader center eyebrow="Destination weddings" title="The signature celebration experience at SHRI MAYA RESORT" text="Choose Silver, Gold, or Royal Luxury and customize decor, food, photography, stay, entertainment, and event management around your guest list." />
        <div className="mt-12 grid gap-7 lg:grid-cols-3">
          {packages.map((item) => <PackageCard key={item._id} item={item} onInquiry={(interest, type) => setInquiry({ interest, type })} />)}
        </div>
      </section>
      <section className="bg-[#071735] px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-center">
          <SectionHeader eyebrow="Royal presentation" title="From haldi mornings to reception nights" text="Our wedding team supports decor concepts, guest hospitality, food counters, photography moments, artist coordination, and every venue transition across the resort." />
          <button onClick={() => setInquiry({ interest: "Complete Destination Wedding Planning", type: "package" })} className="rounded-md bg-gold px-8 py-4 font-bold uppercase tracking-[0.18em] text-royal hover:bg-white">
            Plan My Wedding
          </button>
        </div>
      </section>
      <InquiryModal open={Boolean(inquiry)} interest={inquiry?.interest} type={inquiry?.type} onClose={() => setInquiry(null)} />
    </main>
  );
}
