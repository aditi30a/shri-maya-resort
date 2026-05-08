import { useEffect, useState } from "react";
import InquiryModal from "../components/InquiryModal.jsx";
import SectionHeader from "../components/SectionHeader.jsx";
import { api } from "../lib/api.js";
import { demoEvents, imageOf } from "../lib/resortData.js";

export default function Events() {
  const [events, setEvents] = useState(demoEvents);
  const [inquiry, setInquiry] = useState(null);

  useEffect(() => {
    document.title = "Events | SHRI MAYA RESORT";
    api.get("/api/resort/events").then(({ data }) => data.length && setEvents(data)).catch(() => {});
  }, []);

  return (
    <main className="royal-section pt-28">
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeader center eyebrow="Events" title="Beautifully managed celebrations for every occasion" text="Weddings, corporate events, birthday parties, engagement ceremonies, pool parties, and family gatherings." />
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {events.map((event) => (
            <article key={event._id} className="group overflow-hidden rounded-lg border border-white/12 bg-white/[0.06]">
              <img className="h-64 w-full object-cover transition duration-700 group-hover:scale-110" src={imageOf(event)} alt={event.title} />
              <div className="p-6">
                <h3 className="font-display text-2xl font-bold">{event.title}</h3>
                <p className="mt-3 min-h-20 text-sm leading-7 text-mist">{event.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {event.highlights?.map((item) => <span className="rounded-full border border-white/15 px-3 py-1 text-xs text-mist" key={item}>{item}</span>)}
                </div>
                <button onClick={() => setInquiry({ interest: event.title, type: "event" })} className="mt-6 rounded-md bg-gold px-5 py-3 font-bold text-royal hover:bg-white">
                  Inquiry
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
      <InquiryModal open={Boolean(inquiry)} interest={inquiry?.interest} type={inquiry?.type} onClose={() => setInquiry(null)} />
    </main>
  );
}
