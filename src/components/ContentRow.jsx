import MovieCard from "./MovieCard";
import SkeletonRow from "./SkeletonRow";

export default function ContentRow({ title, movies = [], wide = false, loading = false }) {
  if (loading) return <SkeletonRow title={title} />;
  if (!movies?.length) return null;

  return (
    <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
      <div className="mb-4 flex items-end justify-between">
        <h2 className="text-xl font-extrabold sm:text-2xl">{title}</h2>
      </div>
      <div className="flex gap-4 overflow-x-auto pb-4">
        {movies.map((movie) => (
          <MovieCard key={movie._id || movie.slug} movie={movie.movie || movie} wide={wide} />
        ))}
      </div>
    </section>
  );
}
