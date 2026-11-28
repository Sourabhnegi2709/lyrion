import { useEffect, useRef } from "react";
import gsap from "gsap";
import SplitType from "split-type";
import GrainBackground from "./GrainBackground";


const BannerTitle = () => {
    const titleRef = useRef(null);

    useEffect(() => {

        // 1️⃣ Split text into letters
        const split = new SplitType(titleRef.current, {
            types: "chars",
        });

        // 2️⃣ Intro animation
        gsap.from(split.chars, {
            y: 120,
            opacity: 0,
            stagger: 0.05,
            duration: 1,
            ease: "power4.out",
        });

        // ✅ 3️⃣ ADD HOVER ANIMATION HERE
        split.chars.forEach((char) => {

            char.addEventListener("mouseenter", () => {
                gsap.to(char, {
                    scale: 1.2,
                    duration: 0.3,
                });
            });

            char.addEventListener("mouseleave", () => {
                gsap.to(char, {
                    scale: 1,
                    duration: 0.3,
                });
            });

        });

        // 4️⃣ Mouse movement animation
        const move = (e) => {
            const x = (e.clientX / window.innerWidth - 0.5) * 40;
            const y = (e.clientY / window.innerHeight - 0.5) * 40;

            gsap.to(split.chars, {
                x,
                y,
                stagger: 0.01,
                duration: 0.6,
                ease: "power3.out",
            });
        };

        window.addEventListener("mousemove", move);

        // 5️⃣ Cleanup
        return () => {
            window.removeEventListener("mousemove", move);
            split.revert();
        };

    }, []);

    return (
        <section className="relative flex h-[30svh] items-center justify-center overflow-hidden sm:h-[58vh] lg:h-[65vh]">

            <GrainBackground />
           

            <h1
                ref={titleRef}
                className="select-none text-center text-[clamp(2.5rem,11vw,4rem)] font-black uppercase !tracking-tight leading-[0.9] text-white drop-shadow-[0_3px_14px_rgba(0,0,0,0.65)] sm:text-6xl md:text-7xl"
            >
                CREATIVE
                <br />
                FRAME ART
            </h1>

        </section>
    );
};

export default BannerTitle;