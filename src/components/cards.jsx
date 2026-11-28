

import { useEffect, useState, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    id: 1,
    text: "The best place Reva Graphics, to have for website designing and my personal experience with them is really great. they are so cool clam and professional with there work & best in it. Just want say thanks to both Neel and Vikas for making a beautiful website for us.",
    name: "Mr. Baliyogeshwar Prajapati",
    role: "Bali Dance Studio",
    img: "https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    id: 2,
    text: "Best website designing & development service provided by reva graphics to us. Reva Graphics is an excellent web design and development company...",
    name: "Mr. Vineet Kumar",
    role: "AVSR Kendra",
    img: "https://images.pexels.com/photos/7991650/pexels-photo-7991650.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    id: 3,
    text: "Designing & digital marketing work executed by your team for my company is excellent performance... thanks to your team... Best wishes to Reva Graphics",
    name: "Yashpaal Soni",
    role: "UDEF",
    img: "https://images.pexels.com/photos/7991650/pexels-photo-7991650.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    id: 4,
    text: "Got a dynamic website designed through them and quite Satisfied with the end product. Found Mr. Neel to be responsive and helpful in all stages.",
    name: "Dhruv Bhadoriya",
    role: "MGlobelink",
    img: "https://images.pexels.com/photos/7991583/pexels-photo-7991583.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    id: 5,
    text: "They built an e-commerce website for my business. They are very responsive and professional able to solve my problems.",
    name: "Mr. Umesh Kumar",
    role: "Heavenox",
    img: "https://randomuser.me/api/portraits/men/51.jpg",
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

                        <p className="text-white/90 text-xs sm:text-sm lg:text-[15px] leading-relaxed">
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