export default function SkeletonRow({ title }) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
      <h2 className="mb-4 h-7 w-48 rounded bg-white/10 text-transparent">{title}</h2>
      <div className="flex gap-4 overflow-hidden">
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index} className="h-72 w-44 shrink-0 animate-pulse rounded bg-white/10 sm:w-56" />
        ))}
      </div>
    </section>
  );
}
