import { ArrowLeft, Maximize, SkipForward } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { api } from "../lib/api";
import { demoMovies } from "../lib/demoData";

export default function Player() {
  const { slug } = useParams();
  const [movie, setMovie] = useState(null);
  const videoRef = useRef(null);

  useEffect(() => {
    api
      .get(`/api/movies/${slug}`)
      .then(({ data }) => setMovie(data.movie))
      .catch(() => setMovie(demoMovies.find((item) => item.slug === slug) || demoMovies[0]));
  }, [slug]);

  useEffect(() => {
    const interval = setInterval(() => {
      const video = videoRef.current;
      if (video && movie?._id) {
        api.post(`/api/movies/${movie._id}/progress`, {
          progressSeconds: Math.floor(video.currentTime || 0),
          durationSeconds: Math.floor(video.duration || 0)
        }).catch(() => {});
      }
    }, 10000);
    return () => clearInterval(interval);
  }, [movie?._id]);

  if (!movie) return <div className="grid min-h-screen place-items-center bg-black text-white/70">Preparing stream...</div>;

  return (
    <main className="relative min-h-screen bg-black">
      <div className="absolute left-4 right-4 top-4 z-20 flex items-center justify-between">
        <Link to={`/movie/${movie.slug}`} className="grid h-11 w-11 place-items-center rounded-full bg-black/55 backdrop-blur" title="Back">
          <ArrowLeft />
        </Link>
        <div className="rounded-full bg-black/55 px-4 py-2 text-sm font-bold backdrop-blur">{movie.title}</div>
      </div>
      <video ref={videoRef} src={movie.video?.url || movie.trailer?.url} poster={movie.backdrop?.url} className="h-screen w-full object-contain" controls autoPlay />
      <div className="pointer-events-none absolute bottom-24 right-6 hidden gap-3 md:flex">
        <button className="pointer-events-auto grid h-12 w-12 place-items-center rounded-full bg-white/12 backdrop-blur" title="Autoplay next">
          <SkipForward />
        </button>
        <button onClick={() => videoRef.current?.requestFullscreen?.()} className="pointer-events-auto grid h-12 w-12 place-items-center rounded-full bg-white/12 backdrop-blur" title="Fullscreen">
          <Maximize />
        </button>
      </div>
    </main>
  );
}
