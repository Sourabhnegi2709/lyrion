import { Link } from "react-router-dom";
import heroVideo from "../assets/video.mp4";
import BannerTitle from "./BannerTitle";
import FocusStatement from "./FocusStatement";
import Three from "../threed/Three";



export default function BannerHero({
  videoSrc = heroVideo,
  agencyName = "LYRION FRAME ART",
  className = "",
}) {
  return (
    <>
      <section
        aria-label={`${agencyName} introduction`}
        className={`relative isolate flex min-h-[100svh] w-full flex-col items-stretch bg-neutral-950 text-white sm:h-[100svh] sm:min-h-[42rem] sm:flex-row sm:items-end ${className}`}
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
        {/* <div
          aria-hidden="true"
          className="absolute inset-0 z-[1] bg-[linear-gradient(90deg,rgba(54,69,79,0.76)_0%,rgba(54,69,79,0.42)_56%,rgba(54,69,79,0.12)_100%)]"
        /> */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-[1] bg-gradient-to-t from-black/85 via-black/35 to-black/20 sm:from-charcoal/40 sm:via-transparent sm:to-charcoal/20"
        />
        <div className="relative z-[20] h-[42svh] min-h-[17rem] w-full flex-none sm:absolute sm:inset-0 sm:h-auto">
          <Three transparent style={{ height: "100%", width: "100%" }} />
        </div>

        <div className="relative z-[30] mx-auto mt-auto w-full max-w-7xl px-5 pt-4 pb-8 sm:mt-0 sm:px-10 sm:pt-32 sm:pb-20 lg:px-16">
          <div className="max-w-6xl">

            <BannerTitle />

            <div className="mt-2 max-w-xl text-center text-sm leading-relaxed text-white/95 sm:mt-5 sm:text-left sm:text-base">
              We create films and visual stories that help ambitious brands stand out.
            </div>

            <div className="mt-5 flex w-full items-center justify-center gap-2 sm:mt-8 sm:justify-start sm:gap-3">
                <Link
                  to="/work"
                  className="inline-flex min-w-0 flex-1 items-center justify-center gap-2 rounded-full bg-[#F04C0B] px-3 py-3 text-xs font-semibold text-white transition duration-200 hover:-translate-y-0.5 hover:bg-soft-gray hover:text-[#F04C0B] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:flex-none sm:px-6 sm:py-3.5 sm:text-sm"
                >
                  Explore our work
                  {/* <span aria-hidden="true" className="text-base"></span> */}
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex min-w-0 flex-1 items-center justify-center rounded-full border border-white/60 px-3 py-3 text-xs font-semibold text-white transition-colors duration-200 hover:border-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:flex-none sm:px-6 sm:py-3.5 sm:text-sm"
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
