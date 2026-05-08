import { Heart, Play, Plus, Star, ThumbsDown, ThumbsUp } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { api } from "../lib/api";
import { demoMovies } from "../lib/demoData";
import { useAppStore } from "../store/useAppStore";

export default function MovieDetails() {
  const { slug } = useParams();
  const [data, setData] = useState(null);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const { user, toggleWatchlist } = useAppStore();

  useEffect(() => {
    api
      .get(`/api/movies/${slug}`)
      .then((res) => setData(res.data))
      .catch(() => {
        const movie = demoMovies.find((item) => item.slug === slug) || demoMovies[0];
        setData({ movie, reviews: [{ _id: "demo-review", user: { name: "CineVerse Viewer" }, rating: 5, comment: "Premium presentation and smooth streaming flow." }] });
      });
  }, [slug]);

  if (!data) return <main className="min-h-screen animate-pulse bg-white/5 pt-24" />;

  const { movie, reviews } = data;
  const submitReview = async (event) => {
    event.preventDefault();
    await api.post(`/api/movies/${movie._id}/reviews`, { rating, comment });
    const refreshed = await api.get(`/api/movies/${slug}`);
    setData(refreshed.data);
    setComment("");
  };

  return (
    <main className="min-h-screen pb-16">
      <section className="relative min-h-[68vh] pt-24">
        <img src={movie.backdrop?.url || movie.thumbnail?.url} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-black/15" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6">
          <div className="max-w-2xl">
            <h1 className="text-5xl font-black sm:text-7xl">{movie.title}</h1>
            <div className="mt-4 flex flex-wrap gap-3 text-sm font-bold text-white/70">
              <span className="flex items-center gap-1 text-yellow-300"><Star size={16} fill="currentColor" /> {movie.ratingAverage?.toFixed(1)}</span>
              <span>{movie.releaseYear}</span>
              <span>{movie.durationMinutes}m</span>
              <span>{movie.maturityRating}</span>
            </div>
            <p className="mt-5 text-lg leading-8 text-white/78">{movie.description}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to={`/watch/${movie.slug}`} className="flex items-center gap-2 rounded bg-white px-6 py-3 font-black text-black"><Play size={18} fill="currentColor" /> Watch now</Link>
              {user && <button onClick={() => toggleWatchlist(movie._id)} className="flex items-center gap-2 rounded bg-white/15 px-5 py-3 font-bold"><Plus size={18} /> Watchlist</button>}
              {user && <button onClick={() => api.post(`/api/users/react/${movie._id}`, { type: "like" })} className="grid h-12 w-12 place-items-center rounded bg-white/15"><ThumbsUp size={18} /></button>}
              {user && <button onClick={() => api.post(`/api/users/react/${movie._id}`, { type: "dislike" })} className="grid h-12 w-12 place-items-center rounded bg-white/15"><ThumbsDown size={18} /></button>}
            </div>
          </div>
        </div>
      </section>
      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1fr_380px]">
        <div>
          <h2 className="mb-4 text-2xl font-black">Ratings and Reviews</h2>
          <div className="space-y-3">
            {reviews.map((review) => (
              <div key={review._id} className="rounded border border-white/10 bg-white/6 p-4">
                <div className="flex items-center justify-between">
                  <strong>{review.user?.name}</strong>
                  <span className="flex items-center gap-1 text-yellow-300"><Star size={14} fill="currentColor" /> {review.rating}</span>
                </div>
                <p className="mt-2 text-white/68">{review.comment}</p>
              </div>
            ))}
          </div>
        </div>
        {user && (
          <form onSubmit={submitReview} className="glass rounded p-5">
            <h3 className="mb-4 flex items-center gap-2 text-xl font-black"><Heart size={18} /> Add review</h3>
            <input type="range" min="1" max="5" value={rating} onChange={(event) => setRating(event.target.value)} className="w-full accent-ember" />
            <textarea value={comment} onChange={(event) => setComment(event.target.value)} placeholder="What did you think?" className="mt-4 min-h-32 w-full rounded border border-white/10 bg-black/35 p-3 outline-none" />
            <button className="mt-3 rounded bg-ember px-5 py-3 font-black">Publish review</button>
          </form>
        )}
      </section>
    </main>
  );
}
