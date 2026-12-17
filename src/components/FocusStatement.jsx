import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import SplitType from "split-type";
import statementImage from "../assets/new/9.png";
import "./FocusStatement.css";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function FocusStatement() {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);

  useGSAP(
    () => {
      const split = new SplitType(headingRef.current, { types: "words" });
      const wordsToFill = split.words.filter(
        (word) => !word.closest("[data-accent]"),
      );

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set(wordsToFill, { color: "#15110f" });
        return () => split.revert();
      }

      gsap.fromTo(
        wordsToFill,
        { color: "#f6a985" },
        {
          color: "#15110f",
          duration: 0.4,
          ease: "none",
          stagger: 0.08,
          scrollTrigger: {
            trigger: headingRef.current,
            start: "top 82%",
            end: "bottom 55%",
            scrub: 0.25,
          },
        },
      );

      return () => split.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      aria-labelledby="focus-statement-heading"
      className="overflow-hidden bg-[#fbf0e9] px-5 py-20 sm:px-6 sm:py-24 lg:px-16 lg:py-28"
    >
      <div className="focus-statement__layout mx-auto max-w-7xl">
        <div>
          <span className="text-black font-bold flex items-center mb-4 lg:mb-2 text-2xl">About Us</span>
          <h2
            ref={headingRef}
            id="focus-statement-heading"
            className="focus-statement__heading"
          >
            We believe creative work{" "}
            <span data-accent className="text-[#f04c0b]">
              needs focus.
            </span>{" "}
            That’s why we keep our team tight and our involvement high, so every
            project gets our full attention. No layers, no handoffs—just direct
            collaboration. We build brands from scratch or make them better,
            turning clear ideas into work that actually lasts.
          </h2>
        </div>

        <div className="focus-statement__image">
          <img
            src={statementImage}
            alt="A packaged product identity created for a featured brand campaign"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
