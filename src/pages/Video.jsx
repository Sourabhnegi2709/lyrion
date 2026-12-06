import Seo from "../components/Seo";
import { Link } from "react-router-dom";
import {
    FaCamera,
    FaFilm,
    FaLightbulb,
    FaMicrophone,
    FaPlayCircle,
    FaVideo,
} from "react-icons/fa";
import { FaClapperboard } from "react-icons/fa6";
import VideoShowcase from "../components/VideoShowcase";

export default function VideoPage() {
    return (
        <>
            <Seo
                title="Video Editing Solution | Reva Graphics"
                description="Professional video editing services — cinematic storytelling, social media reels, corporate films, and high-end post-production."
            />

            <div className="bg-white min-h-screen">
                {/* ================= HERO SECTION ================= */}
                <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden bg-soft-gray">
                    <div className="absolute inset-0 "></div>

                    {/* Floating production icons */}
                    <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
                        {/* Left side */}
                        <div className="absolute top-[18%] left-[6%] md:left-[10%] animate-float-slow">
                            <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F04C0B] text-2xl text-white shadow-lg"><FaClapperboard /></span>
                        </div>
                        <div className="absolute top-[42%] left-[3%] md:left-[6%] animate-float">
                            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F04C0B] text-2xl text-white shadow-lg"><FaFilm /></span>
                        </div>
                        <div className="absolute bottom-[28%] left-[8%] md:left-[12%] animate-float-delayed">
                            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F04C0B] text-2xl text-white shadow-lg"><FaCamera /></span>
                        </div>

                        {/* Right side */}
                        <div className="absolute top-[22%] right-[5%] md:right-[9%] animate-float">
                            <span className="flex h-20 w-20 items-center justify-center rounded-2xl bg-[#F04C0B] text-3xl text-white shadow-lg"><FaVideo /></span>
                        </div>
                        <div className="absolute top-[48%] right-[4%] md:right-[7%] animate-float-slow">
                            <span className="flex h-20 w-20 items-center justify-center rounded-2xl bg-[#F04C0B] text-3xl text-white shadow-lg"><FaLightbulb /></span>
                        </div>
                        <div className="absolute bottom-[24%] right-[9%] md:right-[13%] animate-float-delayed">
                            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F04C0B] text-xl text-white shadow-lg"><FaMicrophone /></span>
                        </div>

                        {/* Extra small ones */}
                        <div className="absolute top-[32%] left-[22%] hidden lg:block animate-float">
                            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F04C0B] text-2xl text-white shadow-lg"><FaPlayCircle /></span>
                        </div>
                        <div className="absolute bottom-[38%] right-[22%] hidden lg:block animate-float-slow">
                            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F04C0B] text-xl text-white shadow-lg"><FaClapperboard /></span>
                        </div>
                    </div>

                    <div className="relative z-10 mx-auto max-w-5xl px-4 py-16 text-center sm:px-6 sm:py-20">
                        <div className="mb-4 inline-flex max-w-full items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.18em] text-black/60 backdrop-blur-md sm:px-4 sm:py-2 sm:text-sm sm:tracking-[0.3em]">
                            <span className="h-2 w-2 shrink-0 rounded-full bg-gold animate-pulse sm:h-2.5 sm:w-2.5"></span>
                            Professional reel-creation
                        </div>

                        <h1 className="mb-4 text-3xl font-bold leading-tight tracking-tight text-zinc-900 sm:mb-6 sm:text-6xl md:text-7xl">
                            Video <span className="text-gold">Editing</span> Solution
                        </h1>
                        <div className="mx-auto mt-2 h-1 w-[min(520px,82vw)] rounded-full bg-gradient-to-r from-transparent via-gold to-transparent" />

                        <p className="mx-auto mt-5 mb-8 max-w-3xl px-2 text-sm leading-relaxed text-black/90 sm:mt-6 sm:mb-10 sm:px-4 sm:text-xl md:text-2xl">
                            Cinematic storytelling, high-impact reels, and polished corporate
                            films. We turn your raw footage into content that captivates and
                            converts.
                        </p>

                        <div className="mx-auto flex w-full max-w-xl flex-row items-stretch justify-center gap-2 sm:gap-4">
                            <button
                                onClick={() =>
                                    document
                                        .getElementById("projects")
                                        ?.scrollIntoView({ behavior: "smooth" })
                                }
                                className="min-w-0 flex-1 rounded-full bg-gold px-3 py-2.5 text-xs font-semibold text-charcoal transition-all duration-300 hover:scale-105 hover:shadow-[0_0_35px_rgba(212,175,55,0.35)] active:scale-95 sm:px-6 sm:py-3 sm:text-base lg:px-10 lg:py-4 lg:text-lg"
                            >
                                View Our Work
                            </button>
                            <Link
                                to="/contact"
                                className="min-w-0 flex-1 rounded-full border border-black/30 bg-white/10 px-3 py-2.5 text-xs font-semibold text-black backdrop-blur-md transition-all duration-300 hover:scale-105 hover:bg-white/20 sm:px-6 sm:py-3 sm:text-base lg:px-10 lg:py-4 lg:text-lg"
                            >
                                Start a Project
                            </Link>
                        </div>
                    </div>

                    <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
                        <div className="w-6 h-10 border-2 border-white/70 rounded-full flex items-center justify-center">
                            <div className="w-1 h-2 bg-white/70 rounded-full animate-scroll"></div>
                        </div>
                    </div>
                </section>

                <VideoShowcase
                    eyebrow="Selected work"
                    title="Our Projects"
                    subtitle="A selection of recent work — commercials, social content, and brand films."
                />

                {/* ================= SERVICES ================= */}
                <section className="py-24 bg-slate-50">
                    <div className="max-w-7xl mx-auto px-6">
                        <div className="text-center mb-16">
                            <h2 className="text-5xl font-bold text-charcoal mb-4">
                                What We <span className="text-gold">Deliver</span>
                            </h2>
                            <div className="mx-auto mb-4 h-1 w-[280px] rounded-full bg-gradient-to-r from-transparent via-gold to-transparent" />
                            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                                End-to-end video solutions tailored for brands, creators, and
                                businesses
                            </p>
                        </div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {[
                                {
                                    title: "Commercial & Brand Films",
                                    desc: "High-end commercials, product launches, and brand stories with cinematic color grading and sound design.",
                                },
                                {
                                    title: "Social Media Content",
                                    desc: "Reels, Shorts, TikToks, and vertical videos optimized for engagement and platform algorithms.",
                                },
                                {
                                    title: "Corporate & Event Videos",
                                    desc: "Internal communications, conference highlights, testimonials, and professional event coverage.",
                                },
                                {
                                    title: "Motion Graphics & VFX",
                                    desc: "Custom animations, lower thirds, transitions, and visual effects that elevate your message.",
                                },
                                {
                                    title: "Color Grading",
                                    desc: "Professional color correction and cinematic looks using DaVinci Resolve for a polished finish.",
                                },
                                {
                                    title: "Sound Design & Mixing",
                                    desc: "Clean dialogue, music licensing, sound effects, and balanced audio mixes that feel premium.",
                                },
                            ].map((item, i) => (
                                <div
                                    key={i}
                                    className="group bg-white border border-gray-100 rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1"
                                >
                                    <div className="w-12 h-12 rounded-2xl bg-gold/15 flex items-center justify-center mb-5">
                                        <span className="text-2xl font-bold text-orange-500">
                                            {i + 1}
                                        </span>
                                    </div>
                                    <h3 className="text-xl font-bold text-charcoal mb-3">
                                        {item.title}
                                    </h3>
                                    <p className="text-gray-600 leading-relaxed">{item.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ================= CTA ================= */}
                <section className="py-24 bg-slate-950 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-r from-gold/10 via-transparent to-gold/10"></div>
                    <div className="relative max-w-4xl mx-auto px-6 text-center">
                        <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
                            Ready to elevate your <span className="text-gold">video content</span>?
                        </h2>
                        <p className="text-xl text-white/80 mb-10 max-w-2xl mx-auto">
                            Let’s turn your footage into something unforgettable. Get a free
                            consultation today.
                        </p>
                        <Link
                            to="/contact"
                            className="inline-flex px-12 py-4 bg-gold text-charcoal font-semibold rounded-full text-lg hover:shadow-[0_0_40px_rgba(212,175,55,0.4)] transition-all duration-300 hover:scale-105"
                        >
                            Get Started
                        </Link>
                    </div>
                </section>
            </div>

            {/* Simple floating animation styles */}
            <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-12px); }
        }
        @keyframes float-slow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
        @keyframes float-delayed {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
        }
        .animate-float { animation: float 4s ease-in-out infinite; }
        .animate-float-slow { animation: float-slow 5.5s ease-in-out infinite; }
        .animate-float-delayed { animation: float-delayed 4.8s ease-in-out infinite 0.6s; }
        .scrollbar-hide::-webkit-scrollbar { display: none; }
      `}</style>
        </>
    );
}