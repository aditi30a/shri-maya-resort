import { BedDouble, Check, Users } from "lucide-react";
import { useEffect, useState } from "react";
import InquiryModal from "../components/InquiryModal.jsx";
import SectionHeader from "../components/SectionHeader.jsx";
import { api } from "../lib/api.js";
import { demoRooms, formatCurrency, imageOf } from "../lib/resortData.js";

export default function Rooms() {
  const [rooms, setRooms] = useState(demoRooms);
  const [inquiry, setInquiry] = useState(null);

  useEffect(() => {
    document.title = "Rooms & Stay | SHRI MAYA RESORT";
    api.get("/api/resort/rooms").then(({ data }) => data.length && setRooms(data)).catch(() => {});
  }, []);

  return (
    <main className="royal-section pt-28">
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeader center eyebrow="Rooms & stay" title="Luxury suites and rooms for peaceful resort stays" text="Availability and pricing are dynamic from the admin panel." />
        <div className="mt-12 grid gap-7 lg:grid-cols-3">
          {rooms.map((room) => (
            <article key={room._id} className="overflow-hidden rounded-lg border border-white/12 bg-white/[0.06]">
              <img className="h-72 w-full object-cover" src={imageOf(room)} alt={room.name} />
              <div className="p-6">
                <h3 className="font-display text-2xl font-bold">{room.name}</h3>
                <p className="mt-3 text-sm leading-7 text-mist">{room.description}</p>
                <div className="mt-5 flex items-center justify-between text-sm text-mist">
                  <span className="flex items-center gap-2"><Users size={16} className="text-gold" /> {room.capacity}</span>
                  <span className="flex items-center gap-2"><BedDouble size={16} className="text-gold" /> {room.availableRooms} available</span>
                </div>
                <p className="mt-5 text-3xl font-bold">{formatCurrency(room.pricePerNight)} <span className="text-sm font-normal text-mist">/ night</span></p>
                <div className="mt-5 grid gap-2 text-sm text-mist">
                  {room.amenities?.map((amenity) => <p key={amenity} className="flex gap-2"><Check size={16} className="text-gold" /> {amenity}</p>)}
                </div>
                <button onClick={() => setInquiry({ interest: room.name, type: "room" })} className="mt-6 w-full rounded-md bg-gold px-5 py-3 font-bold text-royal hover:bg-white">
                  Check Availability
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
