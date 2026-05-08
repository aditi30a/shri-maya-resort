export default function LoadingScreen() {
  return (
    <div className="fixed inset-0 z-[70] grid place-items-center bg-royal">
      <div className="text-center">
        <div className="mx-auto h-14 w-14 animate-spin rounded-full border-2 border-gold border-t-transparent" />
        <p className="mt-5 font-display text-xl tracking-[0.2em]">SHRI MAYA RESORT</p>
      </div>
    </div>
  );
}
