import { Mail, MapPin, Phone } from "lucide-react";
import { useState } from "react";
import InquiryModal from "../components/InquiryModal.jsx";
import SectionHeader from "../components/SectionHeader.jsx";

export default function Contact() {
  const [open, setOpen] = useState(false);
  document.title = "Contact Us | SHRI MAYA RESORT";

  return (
    <main className="royal-section pt-28">
      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
        <div>
          <SectionHeader eyebrow="Contact us" title="Start planning your celebration" text="Share your event or stay requirement and our team will continue the conversation on WhatsApp." />
          <div className="mt-8 grid gap-5 text-mist">
            <p className="flex gap-3"><Phone className="text-gold" /> +91 99999 99999</p>
            <p className="flex gap-3"><Mail className="text-gold" /> bookings@shrimayaresort.com</p>
            <p className="flex gap-3"><MapPin className="text-gold" /> SHRI MAYA RESORT, Royal Garden Road, India</p>
          </div>
          <button onClick={() => setOpen(true)} className="mt-8 rounded-md bg-gold px-7 py-4 font-bold uppercase tracking-[0.18em] text-royal hover:bg-white">
            Contact on WhatsApp
          </button>
        </div>
        <iframe
          title="SHRI MAYA RESORT map"
          className="h-[520px] w-full rounded-lg border border-white/10"
          loading="lazy"
          src="https://maps.google.com/maps?q=Shree+Maya+Resort+and+Marriage+Lawn+Patan+Road+Guru+Pipariya+Jabalpur&z=15&output=embed"
        />
      </section>
      <InquiryModal open={open} interest="General Resort Inquiry" type="contact" onClose={() => setOpen(false)} />
    </main>
  );
}
