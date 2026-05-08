import { Check } from "lucide-react";
import { formatCurrency, imageOf } from "../lib/resortData.js";

export default function PackageCard({ item, onInquiry }) {
  return (
    <article className={`group overflow-hidden rounded-lg border ${item.isFeatured ? "border-gold shadow-gold" : "border-white/12"} bg-white/[0.06]`}>
      <div className="relative h-64 overflow-hidden">
        <img className="h-full w-full object-cover transition duration-700 group-hover:scale-110" src={imageOf(item)} alt={item.title} />
        <div className="absolute inset-0 bg-gradient-to-t from-royal via-royal/20 to-transparent" />
        {item.isFeatured && <span className="absolute right-4 top-4 rounded-full bg-gold px-4 py-1 text-xs font-bold uppercase tracking-[0.18em] text-royal">Signature</span>}
      </div>
      <div className="p-6">
        <p className="text-sm text-gold">{item.subtitle}</p>
        <h3 className="mt-2 font-display text-2xl font-bold">{item.title}</h3>
        <p className="mt-3 text-3xl font-bold text-white">{formatCurrency(item.price)}</p>
        <p className="mt-1 text-sm text-mist">{item.guestCapacity}</p>
        <div className="mt-5 grid gap-3 text-sm text-mist">
          {[item.decorations, item.catering, item.photography, item.eventManagement].map((value) => (
            <p key={value} className="flex gap-3"><Check className="mt-0.5 shrink-0 text-gold" size={16} /> {value}</p>
          ))}
        </div>
        <div className="mt-5 flex flex-wrap gap-2">
          {item.features?.map((feature) => <span key={feature} className="rounded-full border border-white/15 px-3 py-1 text-xs text-mist">{feature}</span>)}
        </div>
        <button onClick={() => onInquiry(item.title, "package")} className="mt-6 w-full rounded-md bg-white px-5 py-3 font-bold text-royal transition hover:bg-gold">
          Book Wedding Inquiry
        </button>
      </div>
    </article>
  );
}
