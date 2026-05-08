import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

const links = [
  ["Home", "/"],
  ["About Us", "/about"],
  ["Wedding Packages", "/wedding-packages"],
  ["Events", "/events"],
  ["Gallery", "/gallery"],
  ["Rooms & Stay", "/rooms"],
  ["Contact Us", "/contact"]
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-royal/78 backdrop-blur-2xl">
      <nav className="relative mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="hidden flex-1 items-center gap-5 text-xs font-semibold uppercase tracking-[0.16em] text-mist xl:flex">
          {links.slice(0, 3).map(([label, href]) => (
            <NavLink key={href} to={href} className={({ isActive }) => (isActive ? "text-gold" : "hover:text-white")}>
              {label}
            </NavLink>
          ))}
        </div>

        <Link to="/" className="absolute left-1/2 -translate-x-1/2 text-center font-display text-lg font-bold tracking-[0.18em] text-white sm:text-xl">
          SHRI MAYA RESORT
        </Link>

        <div className="hidden flex-1 items-center justify-end gap-5 text-xs font-semibold uppercase tracking-[0.16em] text-mist xl:flex">
          {links.slice(3).map(([label, href]) => (
            <NavLink key={href} to={href} className={({ isActive }) => (isActive ? "text-gold" : "hover:text-white")}>
              {label}
            </NavLink>
          ))}
        </div>

        <button
          type="button"
          aria-label="Open navigation"
          onClick={() => setOpen(true)}
          className="ml-auto rounded-full border border-white/15 p-2 text-white xl:hidden"
        >
          <Menu size={22} />
        </button>
      </nav>

      {open && (
        <div className="fixed inset-0 z-50 bg-royal/96 p-6 backdrop-blur-xl xl:hidden">
          <div className="flex items-center justify-between">
            <span className="font-display text-lg font-bold tracking-[0.18em]">SHRI MAYA RESORT</span>
            <button type="button" aria-label="Close navigation" onClick={() => setOpen(false)} className="rounded-full border border-white/15 p-2">
              <X size={22} />
            </button>
          </div>
          <div className="mt-12 grid gap-5 text-xl font-semibold">
            {links.map(([label, href]) => (
              <NavLink key={href} to={href} onClick={() => setOpen(false)} className="border-b border-white/10 pb-4 text-mist">
                {label}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
