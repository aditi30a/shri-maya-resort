export default function SectionHeader({ eyebrow, title, text, center = false }) {
  return (
    <div className={center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <p className="text-xs font-bold uppercase tracking-[0.3em] text-gold">{eyebrow}</p>
      <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-white sm:text-5xl">{title}</h2>
      {text && <p className="mt-4 text-base leading-8 text-mist">{text}</p>}
    </div>
  );
}
