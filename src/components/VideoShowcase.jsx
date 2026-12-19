import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import video1 from "../assets/video1.mp4";
import video2 from "../assets/video2.mp4";
import video3 from "../assets/video3_Hfu5Agvb.mp4";
import video4 from "../assets/video4.mp4";
import video5 from "../assets/video5.mp4";
import video6 from "../assets/video6.mp4";

<<<<<<< HEAD
// Optional: add `poster: importedImage` to any item for faster, lighter thumbnails.
export const videoProjects = [
=======
const videoProjects = [
>>>>>>> 5d5e028 (fnl)
  { id: 1, title: "Event Film", category: "Event", video: video1, duration: "1:24" },
  { id: 2, title: "Live Moments", category: "Event", video: video2, duration: "0:48" },
  { id: 3, title: "Brand Experience", category: "Event", video: video3, duration: "2:15" },
  { id: 4, title: "Event Highlights", category: "Event", video: video4, duration: "1:52" },
  { id: 5, title: "On Stage", category: "Event", video: video5, duration: "8:40" },
  { id: 6, title: "Celebration Reel", category: "Event", video: video6, duration: "1:36" },
];

const START = Math.min(2, videoProjects.length - 1);

const ICONS = {
  play: "M8 5v14l11-7z",
  pause: "M6 5h4v14H6zM14 5h4v14h-4z",
  muted:
    "M3 9v6h4l5 5V4L7 9H3zm18.6.4-1.2-1.2-2.4 2.4-2.4-2.4-1.2 1.2 2.4 2.4-2.4 2.4 1.2 1.2 2.4-2.4 2.4 2.4 1.2-1.2-2.4-2.4z",
  sound:
    "M3 9v6h4l5 5V4L7 9H3zm13.5 3a4.5 4.5 0 00-2.5-4v8a4.5 4.5 0 002.5-4zM14 3.2v2.1a7 7 0 010 13.4v2.1a9 9 0 000-17.6z",
  prev: "M15.4 7.4 14 6l-6 6 6 6 1.4-1.4-4.6-4.6z",
  next: "M8.6 16.6 10 18l6-6-6-6-1.4 1.4 4.6 4.6z",
};

function Icon({ name, className = "h-5 w-5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d={ICONS[name]} />
    </svg>
  );
}

export default function VideoShowcase({
  eyebrow = "Selected work",
  title = "Our Projects",
  subtitle = "A selection of recent work — commercials, social content, and brand films",
}) {
<<<<<<< HEAD
  const [active, setActive] = useState(START);
  const [muted, setMuted] = useState(true);
  const [paused, setPaused] = useState(false); // paused by the user
  const [inView, setInView] = useState(false); // slider is on screen
  const [near, setNear] = useState(false); // slider is close: start loading
  const [failed, setFailed] = useState({});
=======
  const [active, setActive] = useState(2);
  const [isNearViewport, setIsNearViewport] = useState(
    () => typeof window === "undefined" || !("IntersectionObserver" in window),
  );
  const sectionRef = useRef(null);
  const videoRefs = useRef([]);
  const [failedVideos, setFailedVideos] = useState({});
>>>>>>> 5d5e028 (fnl)

  const railRef = useRef(null);
  const cardRefs = useRef([]);
  const videoRefs = useRef([]);
  const progressRef = useRef(null);
  const activeRef = useRef(START);
  const scrollTimer = useRef(null);

  const goTo = useCallback((index, behavior = "smooth") => {
    const rail = railRef.current;
    const card = cardRefs.current[index];
    if (!rail || !card) return;
    rail.scrollTo({
      left: card.offsetLeft - (rail.clientWidth - card.offsetWidth) / 2,
      behavior,
    });
  }, []);

  const step = (direction) =>
    goTo((activeRef.current + direction + videoProjects.length) % videoProjects.length);

  // Whichever card settles in the centre becomes the active one.
  const handleScroll = () => {
    clearTimeout(scrollTimer.current);
    scrollTimer.current = setTimeout(() => {
      const rail = railRef.current;
      if (!rail) return;
      const centre = rail.scrollLeft + rail.clientWidth / 2;
      let closest = 0;
      let best = Infinity;
      cardRefs.current.forEach((card, index) => {
        if (!card) return;
        const distance = Math.abs(card.offsetLeft + card.offsetWidth / 2 - centre);
        if (distance < best) {
          best = distance;
          closest = index;
        }
      });
      if (closest !== activeRef.current) {
        activeRef.current = closest;
        setActive(closest);
        setPaused(false);
      }
    }, 100);
  };

  // Centre the starting card, and keep it centred on resize / phone rotation.
  useLayoutEffect(() => {
    goTo(activeRef.current, "auto");
    const onResize = () => goTo(activeRef.current, "auto");
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      clearTimeout(scrollTimer.current);
    };
  }, [goTo]);

  // Auto-pause when scrolled away or when the browser tab is hidden.
  useEffect(() => {
    const rail = railRef.current;
    let visible = false;
    const update = () => setInView(visible && !document.hidden);

    const viewObserver = new IntersectionObserver(
      ([entry]) => {
        visible = entry.intersectionRatio >= 0.5;
        update();
      },
      { threshold: [0, 0.5] }
    );
    const loadObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setNear(true);
      },
      { rootMargin: "300px" }
    );

    viewObserver.observe(rail);
    loadObserver.observe(rail);
    document.addEventListener("visibilitychange", update);

    return () => {
      viewObserver.disconnect();
      loadObserver.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  // Only the centre video ever plays.
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setIsNearViewport(true);
        observer.disconnect();
      },
      { rootMargin: "300px 0px" },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isNearViewport) return;

    videoRefs.current.forEach((video, index) => {
<<<<<<< HEAD
      if (!video || index === active) return;
      video.pause();
      video.muted = true;
      if (video.currentTime > 0.1) video.currentTime = 0.1;
    });

    const video = videoRefs.current[active];
    if (!video) return;
    video.muted = muted;

    if (!inView || paused) {
      video.pause();
      return;
    }

    video.play().catch((error) => {
      if (error.name !== "NotAllowedError") return;
      if (!video.muted) {
        // Browser blocked sound: carry on muted.
        video.muted = true;
        setMuted(true);
        video.play().catch(() => setPaused(true));
=======
      if (!video) return;
      if (isNearViewport && index === active) {
        video.play().catch((error) => {
          if (error.name !== "AbortError") {
            console.error("Could not play project video:", error);
          }
        });
>>>>>>> 5d5e028 (fnl)
      } else {
        setPaused(true);
      }
    });
<<<<<<< HEAD
  }, [active, muted, paused, inView, near, failed]);
=======
  }, [active, isNearViewport]);
>>>>>>> 5d5e028 (fnl)

  const toggleSound = () => {
    const video = videoRefs.current[active];
    if (video) video.muted = !muted; // set inside the tap, needed on iPhone
    setMuted(!muted);
  };

  const handleKeyDown = (event) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      step(1);
    }
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      step(-1);
    }
  };

  const roundButton =
    "flex items-center justify-center rounded-full border border-white/20 bg-black/55 text-white transition hover:bg-white hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#F04C0B]";

  return (
<<<<<<< HEAD
    <section
      id="projects"
      aria-labelledby="video-showcase-heading"
      className="overflow-hidden bg-[#0f1014] py-14 text-white sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 text-center sm:px-6">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.35em] text-[#F04C0B]">{eyebrow}</p>
        <h2 id="video-showcase-heading" className="mb-3 text-3xl font-bold sm:text-5xl">
          {title}
        </h2>
        <div className="mx-auto mb-4 h-1 w-40 rounded-full bg-gradient-to-r from-transparent via-[#F04C0B] to-transparent sm:w-72" />
        <p className="mx-auto max-w-2xl text-sm text-white/60 sm:text-lg">{subtitle}</p>
      </div>
=======
    <section ref={sectionRef} id="projects" aria-labelledby="video-showcase-heading" className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-14 text-center">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.35em] text-[#F04C0B]">{eyebrow}</p>
          <h2 id="video-showcase-heading" className="mb-4 text-5xl font-bold text-charcoal">
            {title}
          </h2>
          <div className="mx-auto mb-4 h-1 w-[260px] rounded-full bg-gradient-to-r from-transparent via-gold to-transparent md:w-[320px]" />
          <p className="mx-auto max-w-3xl text-xl text-gray-600">{subtitle}</p>
        </div>
>>>>>>> 5d5e028 (fnl)

      <div className="group/slider relative mt-8 sm:mt-12">
        <div
          ref={railRef}
          onScroll={handleScroll}
          onKeyDown={handleKeyDown}
          className="relative flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain py-6 [--card:min(74vw,300px)] [scrollbar-width:none] sm:gap-6 sm:[--card:320px] lg:[--card:360px] [&::-webkit-scrollbar]:hidden"
          style={{ paddingInline: "calc(50% - var(--card) / 2)" }}
        >
          {videoProjects.map((project, index) => {
            const isActive = index === active;
            const shouldLoad = near && Math.abs(index - active) <= 2;

            return (
              <article
                key={project.id}
                ref={(card) => {
                  cardRefs.current[index] = card;
                }}
                className={`relative aspect-[3/4] w-[var(--card)] shrink-0 snap-center overflow-hidden rounded-2xl bg-gradient-to-br from-slate-800 to-slate-950 transition duration-500 motion-reduce:transition-none ${
                  isActive
                    ? "scale-100 shadow-[0_0_45px_rgba(240,76,11,0.35)] ring-2 ring-[#F04C0B]"
                    : "scale-90 opacity-50 hover:opacity-80"
                }`}
              >
                {shouldLoad && !failed[project.id] ? (
                  <video
                    ref={(video) => {
                      videoRefs.current[index] = video;
                    }}
                    src={`${project.video}#t=0.1`}
                    poster={project.poster}
                    muted
                    playsInline
                    preload={isActive ? "auto" : project.poster ? "none" : "metadata"}
                    onTimeUpdate={(event) => {
                      const { currentTime, duration } = event.currentTarget;
                      if (isActive && progressRef.current && duration) {
                        progressRef.current.style.transform = `scaleX(${currentTime / duration})`;
                      }
                    }}
                    onEnded={() => step(1)}
                    onError={() => setFailed((current) => ({ ...current, [project.id]: true }))}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                ) : (
                  project.poster && (
                    <img src={project.poster} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
                  )
                )}

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/30" />

                {/* Tap: select a side card, or play/pause the centre one */}
                <button
                  type="button"
                  onClick={() => (isActive ? setPaused((value) => !value) : goTo(index))}
                  aria-label={`${isActive ? (paused ? "Play" : "Pause") : "Show"} ${project.title}`}
                  className="absolute inset-0 flex items-center justify-center focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
                >
                  {(!isActive || paused) && (
                    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/90 text-black shadow-xl">
                      <Icon name="play" className="h-7 w-7" />
                    </span>
                  )}
                </button>

                {failed[project.id] && (
                  <button
                    type="button"
                    onClick={() => setFailed((current) => ({ ...current, [project.id]: false }))}
                    className="absolute inset-x-4 top-1/3 rounded-lg bg-black/80 p-3 text-sm font-semibold"
                  >
<<<<<<< HEAD
                    Video unavailable. Tap to retry.
                  </button>
                )}
=======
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
                          loop
                          muted
                          controls={index === active}
                          playsInline
                          preload={isNearViewport && index === active ? "metadata" : "none"}
                          src={isNearViewport && index === active ? project.video : undefined}
                          className="absolute inset-0 h-full w-full object-cover"
                          onError={() => setFailedVideos((current) => ({ ...current, [project.id]: true }))}
                        />
                      )}
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-black/20" />
>>>>>>> 5d5e028 (fnl)

                {isActive && (
                  <button
                    type="button"
                    onClick={toggleSound}
                    aria-label={muted ? "Unmute video" : "Mute video"}
                    className={`${roundButton} absolute right-3 top-3 h-11 gap-2 px-3`}
                  >
                    <Icon name={muted ? "muted" : "sound"} />
                    {muted && <span className="pr-1 text-xs font-semibold">Unmute</span>}
                  </button>
                )}

                <div className="pointer-events-none absolute inset-x-0 bottom-0 p-4 sm:p-5">
                  <p className="mb-1 text-[11px] font-semibold uppercase tracking-widest text-orange-400">
                    {project.category} • {project.duration}
                  </p>
                  <h3 className="text-lg font-bold sm:text-xl">{project.title}</h3>
                  {isActive && (
                    <div className="mt-3 h-1 overflow-hidden rounded-full bg-white/25">
                      <div ref={progressRef} className="h-full origin-left bg-[#F04C0B]" style={{ transform: "scaleX(0)" }} />
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {/* Side arrows: desktop only, phones swipe */}
        {[
          ["prev", -1, "left-4", "Show previous project"],
          ["next", 1, "right-4", "Show next project"],
        ].map(([icon, direction, side, label]) => (
          <button
            key={icon}
            type="button"
            onClick={() => step(direction)}
            aria-label={label}
            className={`${roundButton} ${side} absolute top-1/2 hidden h-14 w-14 -translate-y-1/2 opacity-70 group-hover/slider:opacity-100 md:flex`}
          >
            <Icon name={icon} className="h-7 w-7" />
          </button>
        ))}
      </div>

      <div className="flex justify-center">
        {videoProjects.map((project, index) => (
          <button
            key={project.id}
            type="button"
            onClick={() => goTo(index)}
            aria-label={`Go to ${project.title}`}
            aria-current={index === active}
            className="px-1 py-3"
          >
            <span
              className={`block h-1.5 rounded-full transition-all ${
                index === active ? "w-8 bg-[#F04C0B]" : "w-2 bg-white/30"
              }`}
            />
          </button>
        ))}
      </div>
    </section>
  );
}
