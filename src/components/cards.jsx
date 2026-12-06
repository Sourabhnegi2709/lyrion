

import { useEffect, useState, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);


const testimonials = [
  {
    id: 1,
    text: "Working with the team was an incredible experience. From planning to final execution, every detail was handled perfectly. The event coverage, cinematic shots, and overall production quality exceeded our expectations.",
    name: "Mr. Ankit Sharma",
    role: "Corporate Event Client",
    img: "https://randomuser.me/api/portraits/men/51.jpg",
  },
  {
    id: 2,
    text: "The production team truly understands creativity and storytelling. They captured every special moment beautifully and delivered outstanding visuals. Their professionalism and attention to detail made the entire experience seamless.",
    name: "Ms. Priya Mehta",
    role: "Wedding Client",
    img: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    id: 3,
    text: "From concept development to the final production, the team delivered exceptional work. The camera work, lighting, editing, and creative direction were simply outstanding. Highly recommended for professional event production.",
    name: "Mr. Rahul Verma",
    role: "Brand & Event Manager",
    img: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    id: 4,
    text: "We were impressed by their ability to turn our vision into reality. The entire shoot was well-organized, creative, and professionally executed. The final photographs and videos perfectly captured the atmosphere of our event.",
    name: "Mr. Dhruv Malhotra",
    role: "Marketing Director",
    img: "https://randomuser.me/api/portraits/men/68.jpg",
  },
  {
    id: 5,
    text: "A highly creative and dedicated production team. They brought fresh ideas, excellent equipment, and a professional approach to our project. The final video production was visually stunning and delivered beyond expectations.",
    name: "Ms. Neha Kapoor",
    role: "Creative Project Client",
    img: "https://randomuser.me/api/portraits/women/68.jpg",
  },
];


export default function Cards() {
  const [active, setActive] = useState(2); //

  useEffect(() => {
    const interval = setInterval(() => {
      setActive((prev) => (prev + 1) % testimonials.length);
    }, 2500); // speed adjust kar sakte ho

    return () => clearInterval(interval);
  }, []);

  return (
    <>
    {/* <Seo
  title="Portfolio | Reva Graphics"
  description="Explore our creative portfolio including branding, web design, and marketing projects."
/> */}

    <div className="min-h-screen bg-[#fbf1ef] overflow-x-hidden">
      {/* ==================== CREATIVE WORK / PROJECT SHOWCASE SECTION ==================== */}
      <section className="pt-16 sm:pt-20 lg:pt-28 pb-20  lg:pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* LEFT */}
          <div className="lg:col-span-5 text-center lg:text-left">
            <span className="text-orange-500 tracking-widest text-xs sm:text-sm font-semibold">
              CLIENT LOVE
            </span>

            <h1 className="text-3xl sm:text-4xl lg:text-6xl xl:text-7xl font-bold mt-3 sm:mt-4 text-[#30303c] leading-tight">
              What our clients say
            </h1>

            <p className="mt-4 sm:mt-6 text-zinc-800 text-sm sm:text-base lg:text-lg max-w-md mx-auto lg:mx-0">
              Real stories from businesses we've helped grow online.
            </p>
          </div>

          {/* FAN CARDS */}
          <div className="lg:col-span-7 flex justify-center mt-10 lg:mt-0">
            <div className="relative w-[240px] sm:w-[320px] lg:w-[380px] h-[400px] sm:h-[460px] lg:h-[500px]">
              {testimonials.map((t, i) => {
                const total = testimonials.length;
                let offset = i - active;

                if (offset > total / 2) offset -= total;
                if (offset < -total / 2) offset += total;

                const isVisible = Math.abs(offset) <= 2;

                return (
                  <div
                    key={t.id}
                    onClick={() => setActive(i)}
                    className="absolute w-full h-full cursor-pointer flex items-end"
                    style={{
                      transformOrigin: "bottom center",

                      // ✅ Responsive fan spacing
                      transform: `
                  translateX(${offset * (window.innerWidth < 640 ? 34 : 80)}px)
                  translateY(${Math.abs(offset) * (window.innerWidth < 640 ? -13 : -25)}px)
                  rotate(${offset * (window.innerWidth < 640 ? 8 : 12)}deg)
                  scale(${offset === 0 ? 1 : 0.9})
                `,

                      transition:
                        "transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)",

                      zIndex: 100 - Math.abs(offset),
                      opacity: isVisible ? 1 : 0,
                    }}
                  >
                    {/* CARD */}
                    <div className="bg-[#F04C0B] rounded-2xl sm:rounded-3xl p-4 sm:p-7 shadow-lg border border-white h-full w-full flex flex-col justify-between hover:shadow-2xl transition">
                      <div>
                        <div className="text-3xl sm:text-5xl text-white/60 mb-3">
                          “
                        </div>

                        <p className="text-white/90 text-xs sm:text-sm lg:text-[19px] leading-relaxed">
                          {t.text}
                        </p>
                      </div>

                      <div className="flex items-center gap-3 sm:gap-4 mt-4 sm:mt-6">
                        <img
                          src={t.img}
                          alt={t.name}
                          className="w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 rounded-lg sm:rounded-xl object-cover"
                        />

                        <div>
                          <h5 className="font-semibold text-sm sm:text-base text-white">
                            {t.name}
                          </h5>
                          <p className="text-white/75 text-xs sm:text-sm">
                            {t.role}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          
        </div>
      </section>

     

    </div>
    </>
  );
}