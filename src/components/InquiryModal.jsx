import { X } from "lucide-react";
import { useState } from "react";
import { api } from "../lib/api.js";
import { whatsappNumber } from "../lib/resortData.js";

const initial = { name: "", phone: "", email: "", date: "", guests: "", message: "" };

export default function InquiryModal({ open, onClose, interest = "SHRI MAYA RESORT", type = "contact" }) {
  const [form, setForm] = useState(initial);
  const [error, setError] = useState("");
  if (!open) return null;

  const update = (event) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }));

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    if (!form.name.trim() || !form.phone.trim() || !form.message.trim()) {
      setError("Name, phone, and message are required.");
      return;
    }

    const payload = {
      ...form,
      guests: form.guests ? Number(form.guests) : undefined,
      type,
      interest,
      message: form.message || `I am interested in ${interest}.`
    };

    try {
      await api.post("/api/resort/inquiries", payload);
    } catch {
      // WhatsApp is still opened so customer intent is not lost if the API is offline.
    }

    const text = `Hello SHRI MAYA RESORT, I am interested in ${interest}.
Name: ${form.name}
Phone: ${form.phone}
Email: ${form.email || "Not shared"}
Preferred Date: ${form.date || "Flexible"}
Guests: ${form.guests || "Not sure"}
Message: ${payload.message}`;
    window.location.href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="fixed inset-0 z-[60] grid place-items-center bg-black/70 px-4 backdrop-blur-sm">
      <form onSubmit={submit} className="glass w-full max-w-2xl rounded-lg p-6 shadow-royal">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-gold">Booking inquiry</p>
            <h3 className="mt-2 font-display text-2xl font-bold">{interest}</h3>
          </div>
          <button type="button" aria-label="Close inquiry" onClick={onClose} className="rounded-full border border-white/15 p-2"><X size={18} /></button>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <input className="rounded-md border border-white/15 bg-white/10 px-4 py-3 outline-none focus:border-gold" name="name" placeholder="Full name" value={form.name} onChange={update} />
          <input className="rounded-md border border-white/15 bg-white/10 px-4 py-3 outline-none focus:border-gold" name="phone" placeholder="Phone number" value={form.phone} onChange={update} />
          <input className="rounded-md border border-white/15 bg-white/10 px-4 py-3 outline-none focus:border-gold" name="email" placeholder="Email address" value={form.email} onChange={update} />
          <input className="rounded-md border border-white/15 bg-white/10 px-4 py-3 outline-none focus:border-gold" name="date" type="date" value={form.date} onChange={update} />
          <input className="rounded-md border border-white/15 bg-white/10 px-4 py-3 outline-none focus:border-gold" name="guests" type="number" min="1" placeholder="Guests" value={form.guests} onChange={update} />
          <textarea className="min-h-28 rounded-md border border-white/15 bg-white/10 px-4 py-3 outline-none focus:border-gold sm:col-span-2" name="message" placeholder="Tell us what you are planning" value={form.message} onChange={update} />
        </div>
        {error && <p className="mt-3 text-sm text-red-200">{error}</p>}
        <button className="mt-6 w-full rounded-md bg-gold px-6 py-3 font-bold uppercase tracking-[0.18em] text-royal transition hover:bg-white" type="submit">
          Send on WhatsApp
        </button>
      </form>
    </div>
  );
}
