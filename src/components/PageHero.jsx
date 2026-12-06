// src/components/PageHero.jsx
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { FaChevronDown } from "react-icons/fa";

const PageHero = ({
  eyebrow,
  title,
  subtitle,
  image,
  fallbackImage,
  theme = "image",
}) => {
  const root = useRef(null);
  const usePeachTheme = theme === "peach";

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
      tl.from(".hero-bg", { scale: 1.25, duration: 2.2, ease: "power2.out" }, 0)
        .from(".hero-eyebrow", { y: 30, opacity: 0, duration: 0.8 }, 0.3)
        .from(
          ".hero-word",
          { yPercent: 120, opacity: 0, duration: 1.1, stagger: 0.12 },
          0.45
        )
        .from(".hero-sub", { y: 30, opacity: 0, duration: 0.9 }, 1)
        .from(".hero-line", { scaleX: 0, duration: 1, transformOrigin: "left" }, 1.1)
        .from(".hero-scroll", { opacity: 0, y: -10, duration: 0.8 }, 1.4);

      gsap.to(".hero-scroll", {
        y: 10,
        repeat: -1,
        yoyo: true,
        duration: 0.9,
        ease: "sine.inOut",
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={root}
      className="relative isolate flex min-h-[70svh] items-center justify-center overflow-hidden bg-[#0b0b0d] pt-28 pb-20 text-white sm:min-h-[70vh] sm:pt-36 sm:pb-16"
    >
      <div
        aria-hidden="true"
        className="hero-bg absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: fallbackImage
            ? `url(${image}), url(${fallbackImage})`
            : `url(${image})`,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/60 to-black/85" />
      <div
        className={`absolute inset-0 ${
          usePeachTheme
            ? "bg-[radial-gradient(ellipse_at_50%_25%,rgba(240,76,11,0.2),transparent_58%)]"
            : "bg-[radial-gradient(ellipse_at_50%_25%,rgba(240,76,11,0.16),transparent_58%)]"
        }`}
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 text-center sm:px-10">
        <p
          className="hero-eyebrow mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-[#F04C0B]"
        >
          {eyebrow}
        </p>
        <h1 className="mx-auto max-w-4xl text-[clamp(2.5rem,9vw,6rem)] font-bold leading-[0.95] tracking-[-0.05em]">
          {title.split(" ").map((word, i, words) => (
            <span key={i} className="mr-2 inline-block overflow-hidden align-bottom sm:mr-3 md:mr-5">
              <span className={`hero-word inline-block ${i === words.length - 1 ? "text-[#F04C0B]" : ""}`}>{word}</span>
            </span>
          ))}
        </h1>
        <div
          className="hero-line mx-auto mt-8 h-[2px] w-24 bg-[#F04C0B]"
        />
        <p
          className="hero-sub mx-auto mt-6 max-w-2xl text-sm leading-6 text-white/75 sm:text-base"
        >
          {subtitle}
        </p>
      </div>

      <FaChevronDown
        className="hero-scroll absolute bottom-8 left-1/2 -translate-x-1/2 text-[#F04C0B]"
      />
    </section>
  );
};

export default PageHero;
