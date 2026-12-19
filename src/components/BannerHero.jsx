import { Link } from "react-router-dom";
import heroVideo from "../assets/video.mp4";
import BannerTitle from "./BannerTitle";
import FocusStatement from "./FocusStatement";
import LazyThree from "../threed/LazyThree";

export default function BannerHero({
  videoSrc = heroVideo,
  agencyName = "LYRION FRAME ART",
  className = "",
}) {
  return (
    <>
      <section
        aria-label={`${agencyName} introduction`}
        className={`relative isolate flex min-h-[100svh] w-full flex-col items-stretch bg-neutral-950 text-white sm:h-[100svh] sm:min-h-[42rem] ${className}`}
      >
        <video
          aria-hidden="true"
          autoPlay
          className="absolute inset-0 z-0 h-full w-full object-cover"
          loop
          muted
          playsInline
          preload="metadata"
          src={videoSrc}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 z-[1] bg-gradient-to-t from-black/90 via-black/30 to-black/25 sm:from-charcoal/40 sm:via-transparent sm:to-charcoal/10"
        />
<<<<<<< HEAD
        <div className="absolute inset-x-0 top-0 z-[20] h-[82svh] lg:h-[62svh] min-h-[23rem] w-full sm:inset-y-0 sm:left-auto sm:right-0 sm:h-full sm:min-h-0 sm:w-[58%]">
          <Three transparent style={{ height: "100%", width: "100%" }} />
=======
        <div className="absolute inset-x-0 top-6 z-[20] h-[62svh] min-h-[23rem] w-full sm:inset-y-0 sm:left-auto sm:right-0 sm:top-0 sm:h-full sm:min-h-0 sm:w-[58%]">
          <LazyThree transparent style={{ height: "100%", width: "100%" }} />
>>>>>>> 5d5e028 (fnl)
        </div>

        <div
          className="relative z-[30] mt-auto flex min-h-[42svh] w-full items-end px-5 py-6 
                sm:absolute sm:inset-y-0 sm:left-0 sm:mt-0 sm:min-h-0 sm:items-center sm:w-[42%] 
                sm:px-8 sm:py-12 lg:px-16"
        >
          <div className="w-full text-left">
            <BannerTitle />
            <p className="mt-4 max-w-md text-sm leading-relaxed text-white/85 sm:mt-5 sm:text-base">
              We create cinematic films and visual stories that turn bold ideas
              into frames people remember.
            </p>

            <div className="mt-5 flex w-full items-center justify-start gap-2 sm:mt-6 sm:gap-3">
              <Link
                to="/work"
                className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full bg-[#F04C0B] px-3 py-3 text-xs font-semibold text-white transition duration-200 hover:-translate-y-0.5 hover:bg-white hover:text-[#F04C0B] sm:flex-none sm:px-6 sm:py-3.5 sm:text-sm"
              >
                Explore our work
              </Link>

              <Link
                to="/contact"
                className="inline-flex min-h-11 flex-1 items-center justify-center rounded-full border border-white/60 px-3 py-3 text-xs font-semibold text-white transition duration-200 hover:border-white hover:bg-white/10 sm:flex-none sm:px-6 sm:py-3.5 sm:text-sm"
              >
                Start a project
              </Link>
            </div>
          </div>
        </div>
      </section>
      <FocusStatement />
    </>
  );
}
