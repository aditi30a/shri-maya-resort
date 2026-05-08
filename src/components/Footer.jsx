import { Facebook, Instagram, Mail, MapPin, Phone } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#041026]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.2fr_0.8fr_1fr] lg:px-8">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-[0.16em]">SHRI MAYA RESORT</h2>
          <p className="mt-4 max-w-sm text-sm leading-7 text-mist">Royal destination weddings, elegant celebrations, and luxury stays crafted with warm Indian hospitality.</p>
          <div className="mt-6 flex gap-3">
            <a aria-label="Instagram" className="rounded-full border border-white/15 p-3 text-gold" href="https://instagram.com" target="_blank" rel="noreferrer"><Instagram size={18} /></a>
            <a aria-label="Facebook" className="rounded-full border border-white/15 p-3 text-gold" href="https://facebook.com" target="_blank" rel="noreferrer"><Facebook size={18} /></a>
          </div>
        </div>
        <div>
          <h3 className="font-semibold uppercase tracking-[0.2em] text-gold">Explore</h3>
          <div className="mt-5 grid gap-3 text-sm text-mist">
            <Link to="/about">About Us</Link>
            <Link to="/wedding-packages">Wedding Packages</Link>
            <Link to="/events">Events</Link>
            <Link to="/gallery">Gallery</Link>
            <Link to="/rooms">Rooms & Stay</Link>
            <Link to="/contact">Contact Us</Link>
          </div>
        </div>
        <div>
          <h3 className="font-semibold uppercase tracking-[0.2em] text-gold">Contact</h3>
          <div className="mt-5 grid gap-4 text-sm text-mist">
            <p className="flex gap-3"><MapPin className="shrink-0 text-gold" size={18} /> SHRI MAYA RESORT, Royal Garden Road, India</p>
            <p className="flex gap-3"><Phone className="text-gold" size={18} /> +91 99999 99999</p>
            <p className="flex gap-3"><Mail className="text-gold" size={18} /> bookings@shrimayaresort.com</p>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-5 text-center text-xs text-mist">Copyright © 2026 SHRI MAYA RESORT. All rights reserved.</div>
    </footer>
  );
}
