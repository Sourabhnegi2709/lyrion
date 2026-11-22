const stats = [
  { label: "Client satisfaction", value: "98%" },
  { label: "Projects delivered", value: "2k+" },
  { label: "Years creating", value: "12+" },
  { label: "Creative minds", value: "40+" },
];

export default function AboutStats() {
  return (
    <section
      aria-label="Studio statistics"
      className="bg-[#F04C0B] px-6 py-12 text-white sm:px-10 sm:py-16 lg:px-16"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-6 md:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="border-t border-white/15 py-6 sm:py-8"
          >
            <p className="text-[clamp(2.5rem,5vw,4.5rem)] font-medium leading-none tracking-[-0.07em] text-white">
              {stat.value}
            </p>
            <p className="mt-3 text-[10px] font-medium uppercase tracking-[0.18em] text-white/55 sm:text-xs">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
