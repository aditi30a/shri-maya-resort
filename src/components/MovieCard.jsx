import { motion } from "framer-motion";
import { Play, Plus, Star } from "lucide-react";
import { Link } from "react-router-dom";

export default function MovieCard({ movie, wide = false }) {
  return (
    <motion.article whileHover={{ y: -8, scale: 1.03 }} className={`group relative shrink-0 overflow-hidden rounded bg-panel ${wide ? "w-80" : "w-44 sm:w-56"}`}>
      <Link to={`/movie/${movie.slug}`}>
        <img src={movie.thumbnail?.url || movie.backdrop?.url} alt={movie.title} className={`${wide ? "h-44" : "h-72"} w-full object-cover transition duration-500 group-hover:scale-110`} loading="lazy" />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/65 to-transparent p-3 pt-20 opacity-0 transition group-hover:opacity-100">
          <h3 className="font-bold">{movie.title}</h3>
          <div className="mt-1 flex items-center gap-3 text-xs text-white/70">
            <span className="flex items-center gap-1 text-yellow-300"><Star size={13} fill="currentColor" /> {movie.ratingAverage?.toFixed?.(1) || movie.ratingAverage}</span>
            <span>{movie.releaseYear}</span>
            <span>{movie.maturityRating}</span>
          </div>
          <div className="mt-3 flex gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-white text-black"><Play size={14} fill="currentColor" /></span>
            <span className="grid h-8 w-8 place-items-center rounded-full border border-white/20 bg-black/40"><Plus size={14} /></span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
