import "./LogoLoader.css";

const LogoLoader = () => (
  <div
    role="status"
    aria-live="polite"
    aria-busy="true"
    className="fixed inset-0 z-[10000] grid min-h-[100svh] place-items-center overflow-hidden bg-[#0b0b0d] px-6 text-white"
  >
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_42%,rgba(240,76,11,0.16),transparent_48%)]"
    />

    <div className="relative flex w-full max-w-sm flex-col items-center text-center">
      <div className="relative mb-8 grid h-20 w-20 place-items-center">
        <span
          aria-hidden="true"
          className="logo-loader__orbit absolute inset-0 rounded-full border border-white/10 border-t-[#F04C0B]"
        />
        <span
          aria-hidden="true"
          className="absolute inset-2 rounded-full border border-[#F04C0B]/20"
        />
        <img
          src="/favicon.svg"
          alt=""
          className="logo-loader__mark relative h-12 w-12 object-contain"
          decoding="async"
        />
      </div>

      <p className="font-display text-4xl tracking-[0.16em] sm:text-5xl">
        LYRION
      </p>
      <p className="mt-1 text-[0.65rem] font-semibold uppercase tracking-[0.42em] text-white/55">
        Frame Art
      </p>
      <p className="mt-8 text-sm text-white/70">Preparing your experience</p>

      <div
        aria-hidden="true"
        className="mt-5 h-px w-48 overflow-hidden bg-white/10"
      >
        <div className="logo-loader__progress h-full bg-[#F04C0B]" />
      </div>
    </div>

    <p
      aria-hidden="true"
      className="absolute bottom-7 text-[0.6rem] uppercase tracking-[0.3em] text-white/30"
    >
      Stories with a cinematic soul
    </p>
  </div>
);

export default LogoLoader;
