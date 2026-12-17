import { useEffect, useState } from "react";
import logo from "../assets/lyrion-logo.webp";

// The logo is shown in four horizontal slices so each part can animate on its own.
const slice =
  "absolute inset-0 h-full w-full transition-[clip-path,opacity,transform,translate,scale] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none";

const LogoLoader = () => {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    // Start only once the image is decoded, so no part of the reveal is missed.
    let timer;
    let cancelled = false;
    const image = new Image();
    image.src = logo;
    const start = () => {
      if (!cancelled) timer = setTimeout(() => setReady(true), 50);
    };
    image.decode().then(start, start);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, []);

  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy="true"
      className="fixed inset-0 z-[10000] grid min-h-[100svh] place-items-center overflow-hidden bg-[#0b0b0d] px-8 text-white"
    >
      <span className="sr-only">Loading Lyrion Frame Arts</span>

      {/* soft moonlight behind the logo */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_42%,rgba(133,135,170,0.22),transparent_55%)] transition-opacity duration-[2000ms] ${
          ready ? "opacity-100" : "opacity-0"
        }`}
      />

      <div aria-hidden="true" className="relative flex w-full max-w-md flex-col items-center">
        <div className="relative aspect-[358/245] w-full">
          {/* 1. top arc and star */}
          <img
            src={logo}
            alt=""
            className={`${slice} origin-[56%_20%] duration-[1100ms] ${
              ready
                ? "scale-100 opacity-100 [clip-path:inset(0_0%_57%_0%)]"
                : "scale-90 opacity-0 [clip-path:inset(0_44%_57%_56%)]"
            }`}
          />
          {/* 2. LYRION wipes in from the left */}
          <img
            src={logo}
            alt=""
            className={`${slice} delay-500 duration-[1100ms] ${
              ready
                ? "opacity-100 [clip-path:inset(43%_0%_30%_0)]"
                : "opacity-0 [clip-path:inset(43%_100%_30%_0)]"
            }`}
          />
          {/* 3. FRAME ARTS opens from the centre */}
          <img
            src={logo}
            alt=""
            className={`${slice} delay-[1100ms] duration-[900ms] ${
              ready
                ? "opacity-100 [clip-path:inset(70%_0%_15%_0%)]"
                : "opacity-0 [clip-path:inset(70%_50%_15%_50%)]"
            }`}
          />
          {/* 4. bottom arc rises */}
          <img
            src={logo}
            alt=""
            className={`${slice} delay-[1300ms] duration-[900ms] [clip-path:inset(85%_0_0_0)] ${
              ready ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
            }`}
          />

          {/* star glint */}
          <span
            className={`absolute left-[56%] top-[20%] h-10 w-10 -translate-x-1/2 -translate-y-1/2 transition-opacity delay-[900ms] duration-700 ${
              ready ? "opacity-100" : "opacity-0"
            }`}
          >
            <span className="block h-full w-full animate-pulse rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.75),transparent_65%)] motion-reduce:animate-none" />
          </span>

          {/* one silver shine, only on the logo itself */}
          <span
            className={`absolute inset-0 bg-[linear-gradient(110deg,transparent_40%,rgba(255,255,255,0.9)_50%,transparent_60%)] bg-[length:300%_100%] bg-no-repeat transition-[background-position] delay-[1900ms] duration-[1200ms] ease-in-out motion-reduce:hidden ${
              ready ? "bg-[position:0%_0]" : "bg-[position:100%_0]"
            }`}
            style={{
              WebkitMaskImage: `url("${logo}")`,
              maskImage: `url("${logo}")`,
              WebkitMaskSize: "100% 100%",
              maskSize: "100% 100%",
            }}
          />
        </div>

        <div className="mt-10 h-px w-48 overflow-hidden bg-white/10">
          <div
            className={`h-full w-full origin-left bg-gradient-to-r from-[#5f6390] to-white transition-[transform,scale] duration-[3000ms] ease-out ${
              ready ? "scale-x-100" : "scale-x-0"
            }`}
          />
        </div>
        <p className="mt-4 text-xs tracking-wide text-white/60">Preparing your experience</p>
      </div>

      <p
        aria-hidden="true"
        className="absolute bottom-7 px-4 text-center text-[0.6rem] uppercase tracking-[0.3em] text-white/30"
      >
        Stories with a cinematic soul
      </p>
    </div>
  );
};

export default LogoLoader;
