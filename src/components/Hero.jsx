import { motion } from "framer-motion";
import { Info, Play } from "lucide-react";
import { Link } from "react-router-dom";

export default function Hero({ movie }) {
  if (!movie) return <div className="h-[78vh] animate-pulse bg-white/5" />;

  return (
    <section className="relative min-h-[78vh] overflow-hidden">
      <img src={movie.backdrop?.url || movie.thumbnail?.url} alt="" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/65 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-black/30" />
      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="relative z-10 mx-auto flex min-h-[78vh] max-w-7xl flex-col justify-end px-4 pb-20 pt-28 sm:px-6">
        <div className="max-w-2xl">
          <p className="mb-3 text-sm font-black uppercase tracking-[0.28em] text-ember">CineVerse Original</p>
          <h1 className="text-5xl font-black leading-none sm:text-7xl">{movie.title}</h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-white/78 sm:text-lg">{movie.description}</p>
          <div className="mt-5 flex flex-wrap gap-3 text-sm font-semibold text-white/72">
            <span>{movie.releaseYear}</span>
            <span>{movie.durationMinutes}m</span>
            <span>{movie.genres?.join(" / ")}</span>
          </div>
          <div className="mt-7 flex gap-3">
            <Link to={`/watch/${movie.slug}`} className="flex items-center gap-2 rounded bg-white px-6 py-3 font-black text-black transition hover:bg-white/85">
              <Play size={19} fill="currentColor" /> Play
            </Link>
            <Link to={`/movie/${movie.slug}`} className="flex items-center gap-2 rounded bg-white/15 px-6 py-3 font-bold backdrop-blur transition hover:bg-white/25">
              <Info size={19} /> Details
            </Link>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
