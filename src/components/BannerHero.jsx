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
        className={`relative isolate flex h-[70svh] min-h-[26rem] w-full items-end bg-neutral-950 text-white sm:h-[100svh] sm:min-h-[42rem] ${className}`}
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
          className="absolute inset-0 z-[1] bg-gradient-to-t from-charcoal/40 via-transparent to-charcoal/20"
        />
        <div className="absolute inset-0 z-[20]">
          <Three transparent style={{ height: "100%", width: "100%" }} />
        </div>

        <div className="relative mx-auto w-full max-w-7xl px-6 pt-12 pb-6 sm:px-10 sm:pt-32 sm:pb-20 lg:px-16">
          <div className="max-w-6xl">

            <BannerTitle />

            <div className="mt-4 flex flex-col gap-7 sm:mt-9 sm:flex-row sm:items-end sm:justify-between">

              <div className="relative z-[30] flex flex-wrap items-center justify-center gap-3 sm:justify-start">
                <Link
                  to="/work"
                  className="inline-flex items-center justify-center gap-3 rounded-full bg-[#F04C0B] px-6 py-3.5 text-sm font-semibold text-white transition duration-200 hover:-translate-y-0.5 hover:bg-soft-gray hover:text-[#F04C0B] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  Explore our work
                  {/* <span aria-hidden="true" className="text-base"></span> */}
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center rounded-full border border-white/45 px-6 py-3.5 text-sm font-semibold text-white transition-colors duration-200 hover:border-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  Start a project
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      <FocusStatement />
    </>
  );
}
