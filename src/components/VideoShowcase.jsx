import { useEffect, useRef, useState } from "react";
import video1 from "../assets/video1.mp4";
import video2 from "../assets/video2.mp4";
import video3 from "../assets/video3_Hfu5Agvb.mp4";
import video4 from "../assets/video4.mp4";
import video5 from "../assets/video5.mp4";
import video6 from "../assets/video6.mp4";

export const videoProjects = [
  { id: 1, title: "Event Film", category: "Event", video: video1, duration: "1:24" },
  { id: 2, title: "Live Moments", category: "Event", video: video2, duration: "0:48" },
  { id: 3, title: "Brand Experience", category: "Event", video: video3, duration: "2:15" },
  { id: 4, title: "Event Highlights", category: "Event", video: video4, duration: "1:52" },
  { id: 5, title: "On Stage", category: "Event", video: video5, duration: "8:40" },
  { id: 6, title: "Celebration Reel", category: "Event", video: video6, duration: "1:36" },
];

export default function VideoShowcase({
  eyebrow = "Selected work",
  title = "Our Projects",
  subtitle = "A selection of recent work — commercials, social content, and brand films",
}) {
  const [active, setActive] = useState(2);
  const videoRefs = useRef([]);
  const [failedVideos, setFailedVideos] = useState({});

  useEffect(() => {
    videoRefs.current.forEach((video, index) => {
      if (!video) return;
      if (index === active) {
        video.play().catch((error) => {
          if (error.name !== "AbortError") {
            console.error("Could not play project video:", error);
          }
        });
      } else {
        video.pause();
        video.currentTime = 0;
      }
    });
  }, [active]);

  const next = () => setActive((current) => (current + 1) % videoProjects.length);
  const prev = () => setActive((current) => (current - 1 + videoProjects.length) % videoProjects.length);

  return (
    <section id="projects" aria-labelledby="video-showcase-heading" className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-14 text-center">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.35em] text-[#F04C0B]">{eyebrow}</p>
          <h2 id="video-showcase-heading" className="mb-4 text-5xl font-bold text-charcoal">
            {title}
          </h2>
          <div className="mx-auto mb-4 h-1 w-[260px] rounded-full bg-gradient-to-r from-transparent via-gold to-transparent md:w-[320px]" />
          <p className="mx-auto max-w-3xl text-xl text-gray-600">{subtitle}</p>
        </div>

        <div className="relative">
          <div className="mt-10 flex justify-center lg:mt-0">
            <div className="relative h-[420px] w-[260px] sm:h-[460px] sm:w-[320px] lg:h-[500px] lg:w-[380px]">
              {videoProjects.map((project, index) => {
                let offset = index - active;
                if (offset > videoProjects.length / 2) offset -= videoProjects.length;
                if (offset < -videoProjects.length / 2) offset += videoProjects.length;
                const isVisible = Math.abs(offset) <= 2;

                return (
                  <div
                    key={project.id}
                    onClick={() => setActive(index)}
                    className="absolute flex h-full w-full cursor-pointer items-end"
                    style={{
                      transformOrigin: "bottom center",
                      transform: `translateX(${offset * (window.innerWidth < 640 ? 40 : 80)}px) translateY(${Math.abs(offset) * (window.innerWidth < 640 ? -15 : -25)}px) rotate(${offset * (window.innerWidth < 640 ? 8 : 12)}deg) scale(${offset === 0 ? 1 : 0.9})`,
                      transition: "transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)",
                      zIndex: 100 - Math.abs(offset),
                      opacity: isVisible ? 1 : 0,
                      pointerEvents: isVisible ? "auto" : "none",
                    }}
                  >
                    <div className="relative h-full w-full overflow-hidden rounded-2xl border-4 border-orange-300 bg-slate-950 shadow-lg transition hover:shadow-2xl sm:rounded-3xl">
                      {failedVideos[project.id] ? (
                        <button
                          type="button"
                          onClick={(event) => {
                            event.stopPropagation();
                            setFailedVideos((current) => ({ ...current, [project.id]: false }));
                          }}
                          className="absolute inset-0 flex h-full w-full items-center justify-center bg-slate-950 px-6 text-sm font-semibold text-white"
                        >
                          Video unavailable. Tap to retry.
                        </button>
                      ) : (
                        <video
                          ref={(video) => {
                            videoRefs.current[index] = video;
                          }}
                          src={project.video}
                          autoPlay={index === active}
                          loop
                          muted
                          controls={index === active}
                          playsInline
                          preload={index === active ? "metadata" : "none"}
                          className="absolute inset-0 h-full w-full object-cover"
                          onError={() => setFailedVideos((current) => ({ ...current, [project.id]: true }))}
                        />
                      )}
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-black/20" />

                      {index !== active && (
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/90 text-slate-950 shadow-xl backdrop-blur-sm">
                            <svg className="ml-1 h-7 w-7" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                              <path d="M8 5v14l11-7z" />
                            </svg>
                          </div>
                        </div>
                      )}

                      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-7">
                        <div>
                          <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-orange-400">
                            {project.category}
                          </p>
                          <h5 className="text-base font-semibold text-white sm:text-lg">
                            {project.title}
                          </h5>
                        </div>
                        <span className="shrink-0 rounded-full bg-black/70 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
                          {project.duration}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-8 flex justify-center gap-4">
            <button
              type="button"
              onClick={prev}
              aria-label="Show previous project"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-gray-200 text-gray-600 transition hover:bg-gray-50"
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Show next project"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-gray-200 text-gray-600 transition hover:bg-gray-50"
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
