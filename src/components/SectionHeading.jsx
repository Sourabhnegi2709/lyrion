// src/components/SectionHeading.jsx
import Reveal from "./Reveal";

const SectionHeading = ({
  eyebrow,
  title,
  subtitle,
  center = true,
  variant = "light",
}) => {
  const isDark = variant === "dark";

  return (
    <Reveal
      stagger={0.15}
      y={30}
      className={`mb-14 ${center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}`}
    >
      <p
        className={`text-xs font-semibold uppercase tracking-[0.35em] ${
          isDark || variant === "brand" ? "text-[#F04C0B]" : "text-amber-400"
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`mt-4 text-3xl font-bold sm:text-4xl md:text-5xl ${
          isDark ? "text-[#F2F2F2]" : "text-black"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-5 ${isDark ? "text-white/65" : "text-gray-600"}`}>
          {subtitle}
        </p>
      )}
    </Reveal>
  );
};

export default SectionHeading;
