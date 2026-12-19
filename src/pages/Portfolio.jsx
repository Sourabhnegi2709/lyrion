import { useEffect, useRef, useState } from "react";
import LazyThree from "../threed/LazyThree";
import salonImage from "../assets/big-slider1.jpg";
import pantherImage from "../assets/big-slider2.jpg";
import lodzImage from "../assets/big-slider3.webp";
import freshGrillImage from "../assets/big-slider6.webp";
import oceanWavesImage from "../assets/big-slider8.webp";
import fallbackImage from "../assets/portfolio-fallback.svg";
import Seo from "../components/Seo";

const projects = [
  {
    id: "reema-malhotra",
    title: "Reema Malhotra",
    category: "Brand identity",
    image: salonImage,
    description:
      "A refined gold-and-black identity carried across the salon storefront, team apparel, and branded merchandise.",
  },
  {
    id: "panther",
    title: "Panther Handicrafts",
    category: "Packaging & merchandise",
    image: pantherImage,
    description:
      "A bold visual system for Panther Worldwide Handicrafts Exports, applied across apparel, accessories, and packaging.",
  },
  {
    id: "lodz-cashews",
    title: "LODZ Cashews",
    category: "Packaging design",
    image: lodzImage,
    description:
      "A premium cashew range with confident black packaging, warm product tones, and clear flavour differentiation.",
  },
  {
    id: "fresh-grill",
    title: "Fresh Grill",
    category: "Restaurant identity",
    image: freshGrillImage,
    description:
      "A distinctive restaurant identity brought to life through storefronts, menus, packaging, and team apparel.",
  },
  {
    id: "ocean-waves",
    title: "Ocean Waves",
    category: "Brand identity",
    image: oceanWavesImage,
    description:
      "A crisp seafood brand system built around a memorable wave mark and a confident blue-and-white palette.",
  },
];

export default function Portfolio() {
  const [selectedProject, setSelectedProject] = useState(null);
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedProject && !dialog.open) {
      dialog.showModal();
    } else if (!selectedProject && dialog.open) {
      dialog.close();
    }
  }, [selectedProject]);

  const closeDialog = () => dialogRef.current?.close();

  return (
<<<<<<< HEAD
    <>
      <Seo
        title="Portfolio | Lyrion Frame Art"
        description="Selected campaigns, commercial projects, and creative work by Lyrion Frame Art."
      />
      <main className="min-h-screen overflow-hidden bg-[#0b0b0d] text-white">
        <section
          aria-labelledby="portfolio-heading"
          className="relative isolate overflow-hidden pb-12 pt-28 sm:pb-16 sm:pt-36"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_25%,rgba(240,76,11,0.2),transparent_58%)]"
=======
    <main className="min-h-screen overflow-hidden bg-[#0b0b0d] text-white">
      <section
        aria-labelledby="portfolio-heading"
        className="relative isolate overflow-hidden pb-12 pt-28 sm:pb-16 sm:pt-36"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_25%,rgba(240,76,11,0.2),transparent_58%)]"
        />
        <div className="mx-auto max-w-7xl px-5 text-center sm:px-10">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-[#F04C0B]">
            Selected projects
          </p>
          <h1
            id="portfolio-heading"
            className="text-[clamp(2.5rem,9vw,6rem)] font-bold leading-[0.95] tracking-[-0.05em]"
          >
            Stories made
            <br />
            <span className="text-[#F04C0B]">to be remembered.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-sm leading-6 text-white/70 sm:text-base">
            Explore a few of the identities and visual stories we have brought
            to life. Drag to rotate, then select a frame to take a closer look.
          </p>
        </div>

        <div className="mx-auto mt-4 h-[48svh] min-h-[21rem] max-h-[42rem] w-full max-w-7xl sm:mt-0 sm:h-[62svh] sm:min-h-[30rem]">
          <LazyThree
            transparent
            camera={{ position: [0, 0, 5.5], fov: 50 }}
            projects={projects}
            onSelect={setSelectedProject}
            style={{ height: "100%", width: "100%" }}
>>>>>>> 5d5e028 (fnl)
          />
          <div className="mx-auto max-w-7xl px-5 text-center sm:px-10">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-[#F04C0B]">
              Selected projects
            </p>
            <h1
              id="portfolio-heading"
              className="text-[clamp(2.5rem,9vw,6rem)] font-bold leading-[0.95] tracking-[-0.05em]"
            >
              Stories made
              <br />
              <span className="text-[#F04C0B]">to be remembered.</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-sm leading-6 text-white/70 sm:text-base">
              Explore a few of the identities and visual stories we have brought
              to life. Drag to rotate, then select a frame to take a closer
              look.
            </p>
          </div>

          <div className="mx-auto mt-4 h-[48svh] min-h-[21rem] max-h-[42rem] w-full max-w-7xl sm:mt-0 sm:h-[62svh] sm:min-h-[30rem]">
            <Three
              transparent
              camera={{ position: [0, 0, 5.5], fov: 50 }}
              projects={projects}
              onSelect={setSelectedProject}
              style={{ height: "100%", width: "100%" }}
            />
          </div>

          <p className="px-5 text-center text-xs uppercase tracking-[0.18em] text-white/45 sm:text-sm">
            Drag or swipe to explore{" "}
            <span className="px-2 text-[#F04C0B]">·</span>
            Tap a project to view details
          </p>
        </section>

        <dialog
          ref={dialogRef}
          aria-labelledby="portfolio-dialog-title"
          onClose={() => setSelectedProject(null)}
          onClick={(event) => {
            if (event.target === dialogRef.current) closeDialog();
          }}
          className="m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-5xl overflow-y-auto rounded-3xl border border-white/10 bg-[#151518] p-0 text-white shadow-2xl backdrop:bg-black/80"
        >
          {selectedProject && (
            <div className="grid md:grid-cols-2">
              <div className="relative aspect-[4/3] bg-neutral-900 md:aspect-auto md:min-h-[28rem]">
                <img
                  src={selectedProject.image}
                  alt={`${selectedProject.title} project`}
                  className="absolute inset-0 h-full w-full object-cover"
                  onError={(event) => {
                    if (event.currentTarget.dataset.fallbackApplied) return;
                    event.currentTarget.dataset.fallbackApplied = "true";
                    event.currentTarget.src = fallbackImage;
                  }}
                />
              </div>
              <div className="relative flex flex-col justify-center p-6 sm:p-10">
                <button
                  type="button"
                  aria-label="Close project details"
                  onClick={closeDialog}
                  className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-xl text-white/70 transition hover:border-white/40 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F04C0B]"
                >
                  ×
                </button>
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-[#F04C0B]">
                  {selectedProject.category}
                </p>
                <h2
                  id="portfolio-dialog-title"
                  className="pr-10 text-3xl font-bold leading-tight sm:text-4xl"
                >
                  {selectedProject.title}
                </h2>
                <p className="mt-5 leading-relaxed text-white/70">
                  {selectedProject.description}
                </p>
              </div>
            </div>
          )}
        </dialog>
      </main>
    </>
  );
}
