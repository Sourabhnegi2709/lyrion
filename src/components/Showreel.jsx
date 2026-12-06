import { useEffect, useRef, useState } from "react";
import video1 from "../assets/video1.mp4";
import video2 from "../assets/video2.mp4";
import video3 from "../assets/video3.mp4";
import video4 from "../assets/video4.mp4";
import campaignImage from "../assets/big-slider1.jpg";
import productImage from "../assets/big-slider2.jpg";
import foodImage from "../assets/big-slider3.webp";
import brandImage from "../assets/big-slider6.webp";

const reels = [
  { title: "Brand Films", category: "Storytelling", image: campaignImage, video: video1 },
  { title: "Product Films", category: "Commercial", image: productImage, video: video2 },
  { title: "Food Films", category: "Campaigns", image: foodImage, video: video3 },
  { title: "Lifestyle ", category: "Production", image: brandImage, video: video4 },
];

export default function Showreel() {
  const [activeIndex, setActiveIndex] = useState(null);
  const videoRefs = useRef([]);

  useEffect(() => {
    const videos = videoRefs.current;

    videos.forEach((video, index) => {
      if (!video) return;

      if (index === activeIndex) {
        video.play().catch((error) => {
          if (error.name !== "AbortError") {
            console.error("Could not play showreel preview:", error);
          }
        });
      } else {
        video.pause();
        video.currentTime = 0;
      }
    });

    return () => {
      videos.forEach((video) => video?.pause());
    };
  }, [activeIndex]);

  return (
    <section
      aria-labelledby="showreel-heading"
      className="bg-[#fff] py-20 text-black sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
        <p className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#F04C0B]">
          <span aria-hidden="true" className="h-px w-8 bg-[#F04C0B]" />
          Showreel
        </p>
        <div className="mb-10 flex flex-col gap-4 sm:mb-14 sm:flex-row sm:items-end sm:justify-between">
          <h2
            id="showreel-heading"
            className="max-w-3xl text-[clamp(2.5rem,5vw,5rem)] font-medium leading-[1.02] tracking-[-0.06em]"
          >
            Stories made{" "}
            <span className="text-[#F04C0B]">to move.</span>
          </h2>
          <p className="max-w-sm text-sm leading-6 text-black sm:text-base">
            Hover over a frame to preview our work. All previews play muted.
          </p>
        </div>

        <div className="-mx-3 grid grid-cols-1 gap-4 sm:mx-0 sm:grid-cols-2 lg:grid-cols-4">
          {reels.map((reel, index) => (
            <article
              key={reel.title}
              tabIndex={0}
              aria-label={`${reel.title} preview. Focus or hover to play muted.`}
              className="group relative aspect-[3/4] overflow-hidden rounded-xl bg-neutral-800 outline-none focus-visible:ring-2 focus-visible:ring-[#F04C0B] focus-visible:ring-offset-4 focus-visible:ring-offset-[#0B0B0D] sm:aspect-[4/5] sm:rounded-2xl"
              onMouseEnter={() => setActiveIndex(index)}
              onMouseLeave={() =>
                setActiveIndex((current) => (current === index ? null : current))
              }
              onFocus={() => setActiveIndex(index)}
              onBlur={(event) => {
                if (
                  !event.currentTarget.contains(event.relatedTarget) &&
                  !event.currentTarget.matches(":hover")
                ) {
                  setActiveIndex((current) =>
                    current === index ? null : current,
                  );
                }
              }}
            >
              <img
                src={reel.image}
                alt=""
                className={`absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105 ${
                  activeIndex === index ? "opacity-0" : "opacity-100"
                }`}
              />
              <video
                ref={(video) => {
                  videoRefs.current[index] = video;
                }}
                aria-hidden="true"
                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
                  activeIndex === index ? "opacity-100" : "opacity-0"
                }`}
                loop
                muted
                playsInline
                preload="none"
                poster={reel.image}
                src={reel.video}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 "
              />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 sm:p-6">
                <div>
                  {/* <p className="mb-1 text-xs font-medium uppercase tracking-[0.18em] text-[#F04C0B]">
                    {reel.category}
                  </p> */}
                  <h3 className="text-[1rem] tracking-normal bg-[#fff] p-2 text-[#f04c0b] justify-center rounded-xl border border-white/60   sm:text-[1.125rem]">
                    {reel.title}
                  </h3>
                </div>
                <span
                  aria-hidden="true"
                  className="mb-1 flex h-9 w-9 flex-shrink-0 items-center bg-[#F04C0B] text-[#000] justify-center rounded-full border border-white/60 text-sm"
                >
                  {activeIndex === index ? "Ⅱ" : "↗"}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
