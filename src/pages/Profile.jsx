import { Clock, Heart, Settings } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import MovieCard from "../components/MovieCard";
import { api } from "../lib/api";
import { useAppStore } from "../store/useAppStore";

export default function Profile() {
  const { user } = useAppStore();
  const [history, setHistory] = useState([]);
  const [recs, setRecs] = useState([]);

  useEffect(() => {
    if (user) {
      api.get("/api/users/history").then(({ data }) => setHistory(data));
      api.get("/api/movies/recommendations").then(({ data }) => setRecs(data.items));
    }
  }, [user]);

  if (!user) return <Navigate to="/login" replace />;

  return (
    <main className="mx-auto min-h-screen max-w-7xl px-4 pb-16 pt-24 sm:px-6">
      <section className="glass rounded p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.22em] text-ember"><Settings size={16} /> Profile</p>
            <h1 className="mt-2 text-4xl font-black">{user.profile?.displayName || user.name}</h1>
            <p className="mt-1 text-white/60">{user.email}</p>
          </div>
          <Link to="/browse" className="rounded bg-white px-5 py-3 text-center font-black text-black">Find something new</Link>
        </div>
      </section>
      <section className="py-8">
        <h2 className="mb-4 flex items-center gap-2 text-2xl font-black"><Clock /> Watch history</h2>
        <div className="flex gap-4 overflow-x-auto pb-4">
          {history.map((item) => item.movie && <MovieCard key={item._id} movie={item.movie} wide />)}
          {!history.length && <p className="text-white/60">Start watching to build your history and resume row.</p>}
        </div>
      </section>
      <section className="py-4">
        <h2 className="mb-4 flex items-center gap-2 text-2xl font-black"><Heart /> Recommended for you</h2>
        <div className="flex gap-4 overflow-x-auto pb-4">
          {recs.map((movie) => <MovieCard key={movie._id} movie={movie} />)}
        </div>
      </section>
    </main>
  );
}
