import { useState, useRef, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { FaAngleDown } from "react-icons/fa";
import { HiOutlineMenuAlt3, HiX } from "react-icons/hi";
import { FaLinkedin, FaInstagram, FaYoutube } from "react-icons/fa";
import logo from "../assets/lyrion-logo.png";

const dropdownConfigs = {
    services: {
        label: "Services",
        to: "#",
        items: [
            { to: "/cinematography", label: "Film & Cinematography"},
            { to: "/commercial", label: "Commercial Production"},
            { to: "/production", label: "Post Production"},
        ],
    },
    work: {
        label: "Work",
        to: "#",
        items: [
            { to: "/video", label: "Video Work" },
            { to: "/portfolio", label: "Portfolio" },
            { to: "/gallery", label: "Gallery" },
        ],
    },
};

const navLinkClass = ({ isActive }) =>
    `nav-animate-item rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-200 ${isActive ? "text-gold" : "text-charcoal hover:text-gold"
    }`;

/* ================= MOBILE MENU DATA ================= */
const mobileLinks = [
    { label: "Home", to: "/" },
    { label: "About", to: "/about" },
    ...Object.entries(dropdownConfigs).map(([key, config]) => ({ key, ...config })),
];

const socialLinks = [
    { label: "Instagram", href: "https://www.instagram.com/prince_dop07", Icon: FaInstagram },
    { label: "YouTube", href: "https://www.youtube.com/@Princecinematographr", Icon: FaYoutube },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/prince-s-singh-a9b2212b2", Icon: FaLinkedin },
];

const mobileRowClass = (highlight) =>
    `flex w-full items-center gap-3 py-4 text-left text-2xl font-bold tracking-tight transition-colors ${
        highlight ? "text-[#FF7A45]" : "text-white"
    }`;

export default function Navbar() {
    /* ================= STATE ================= */
    const [desktopDropdown, setDesktopDropdown] = useState(null);
    const [mobileDropdown, setMobileDropdown] = useState(null);
    const [mobileOpen, setMobileOpen] = useState(false);

    const scope = useRef(null);
    const mobileMenuRef = useRef(null);
    const mobileBackdropRef = useRef(null);
    const menuTimeline = useRef(null);

    const location = useLocation();

    /* ================= ENTRANCE ANIMATION ================= */
    useGSAP(
        () => {
            gsap.fromTo(
                scope.current,
                { opacity: 0, y: -24 },
                { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" },
            );

            gsap.fromTo(
                scope.current?.querySelectorAll(".nav-animate-item"),
                { opacity: 0, y: 14 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.6,
                    stagger: 0.07,
                    delay: 0.12,
                    ease: "power3.out",
                },
            );
        },
        { scope },
    );

    /* ================= MOBILE DROPDOWN ================= */
    const toggleMobile = (name) => {
        setMobileDropdown((prev) => (prev === name ? null : name));
    };

    /* ================= LOCK BODY SCROLL ================= */
    useEffect(() => {
        if (!mobileOpen) return;

        const previousOverflowY = document.body.style.overflowY;
        document.body.style.overflowY = "hidden";
        return () => {
            document.body.style.overflowY = previousOverflowY;
        };
    }, [mobileOpen]);

    /* ================= MOBILE MENU REVEAL ================= */
    // One timeline: play() opens, reverse() closes.
    useGSAP(() => {
        const panel = mobileMenuRef.current;
        const origin = "at calc(100% - 41px) 48px"; // centre of the hamburger

        menuTimeline.current = gsap
            .timeline({ paused: true })
            .fromTo(
                mobileBackdropRef.current,
                { autoAlpha: 0 },
                { autoAlpha: 1, duration: 0.3, ease: "none" },
                0,
            )
            .fromTo(
                panel,
                { visibility: "hidden", clipPath: `circle(0px ${origin})` },
                {
                    visibility: "visible",
                    clipPath: `circle(150% ${origin})`,
                    duration: 0.65,
                    ease: "power3.inOut",
                },
                0,
            )
            .fromTo(
                panel.querySelectorAll(".menu-item"),
                { autoAlpha: 0, y: 28 },
                { autoAlpha: 1, y: 0, duration: 0.4, stagger: 0.05, ease: "power3.out" },
                0.25,
            );
    });

    useEffect(() => {
        const timeline = menuTimeline.current;
        if (!timeline) return;
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        if (mobileOpen) timeline.timeScale(reduced ? 20 : 1).play();
        else timeline.timeScale(reduced ? 20 : 1.5).reverse();
    }, [mobileOpen]);

    // Close on Escape, or when the screen grows to desktop size.
    useEffect(() => {
        if (!mobileOpen) return;
        const desktop = window.matchMedia("(min-width: 1024px)");
        const onKey = (event) => event.key === "Escape" && setMobileOpen(false);
        const onResize = () => desktop.matches && setMobileOpen(false);

        window.addEventListener("keydown", onKey);
        desktop.addEventListener("change", onResize);
        return () => {
            window.removeEventListener("keydown", onKey);
            desktop.removeEventListener("change", onResize);
        };
    }, [mobileOpen]);

    const closeMobile = () => setMobileOpen(false);

    return (
        <>
            {/* ================= NAVBAR ================= */}
            <div className="fixed backdrop-blur-sm inset-x-0 top-4 z-[9999]">
            <nav
                ref={scope}
                className="relative mx-auto  w-[calc(100%-2rem)] max-w-7xl"
            >
                <div className="relative flex h-16 items-center justify-between">
                    {/* BRAND */}
                    <Link
                        to="/"
                        aria-label="Lyrion Frame Arts home"
                        className="nav-animate-item flex h-12 items-center rounded-xl bg-black px-2"
                    >
                        <img
                            src={logo}
                            
                            alt="Lyrion Frame Arts"
                            className="h-20 w-auto max-w-[180px] object-contain"
                        />
                    </Link>

                    {/* ================= DESKTOP ================= */}
                    <div className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 rounded-full border border-white/60 bg-white/75 p-1.5 text-charcoal shadow-lg shadow-black/10 ring-1 ring-black/[0.03] backdrop-blur-2xl backdrop-saturate-150 lg:flex">
                        <NavLink to="/" className={navLinkClass}>
                            Home
                        </NavLink>

                        <NavLink to="/about" className={navLinkClass}>
                            About
                        </NavLink>

                        {Object.entries(dropdownConfigs).map(([key, config]) => {
                            const isGroupActive = config.items.some(
                                (item) => location.pathname === item.to,
                            );

                            return (
                                <div
                                    key={key}
                                    className="relative"
                                    onMouseEnter={() => setDesktopDropdown(key)}
                                    onMouseLeave={() => setDesktopDropdown(null)}
                                >
                                <button
                                    type="button"
                                    onClick={() => setDesktopDropdown(key)}
                                    className={`nav-animate-item flex items-center gap-1 rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-200 ${
                                        isGroupActive
                                            ? "text-orange-600"
                                            : "text-charcoal hover:text-gold"
                                    }`}
                                    aria-haspopup="true"
                                    aria-expanded={desktopDropdown === key}
                                >
                                        {config.label}
                                        <FaAngleDown
                                            className={`transition-transform duration-300 ${desktopDropdown === key ? "rotate-180" : ""
                                                }`}
                                        />
                                </button>

                                    {/* DROPDOWN PANEL */}
                                    <div
                                        className={`absolute left-0 z-20 mt-2 max-h-[70vh] w-64 origin-top overflow-y-auto rounded-2xl border border-slate-100 bg-white shadow-xl transition-all duration-300 ${desktopDropdown === key
                                                ? "opacity-100 scale-100 visible"
                                                : "opacity-0 scale-95 invisible"
                                            }`}
                                    >
                                        <div className="h-1 w-full bg-orange-500" />
                                        {config.items.map((item) => (
                                            <NavLink
                                                key={item.to}
                                                to={item.to}
                                                onClick={() => setDesktopDropdown(null)}
                                                className={({ isActive }) =>
                                                    `nav-animate-item block px-6 py-3 transition-colors ${isActive
                                                        ? "text-orange-500"
                                                        : "text-gray-700 hover:text-orange-500"
                                                    }`
                                                }
                                            >
                                                {item.label}
                                            </NavLink>
                                        ))}
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    <NavLink
                        to="/contact"
                        className={({ isActive }) =>
                            `nav-animate-item hidden items-center rounded-full px-5 py-3 text-sm font-semibold transition-colors duration-200 lg:flex ${isActive
                                ? "bg-gold text-charcoal"
                                : "bg-[#F04C0B] text-white hover:bg-white hover:text-black"
                            }`
                        }
                    >
                        Contact Us
                        {/* <span aria-hidden="true" className="ml-2 text-base leading-none">↗</span> */}
                    </NavLink>

                    {/* HAMBURGER */}
                    <button
                        className="nav-animate-item hamburger rounded-full border border-white/60 bg-white/75 p-3 text-2xl text-charcoal shadow-lg shadow-black/10 ring-1 ring-black/[0.03] backdrop-blur-2xl backdrop-saturate-150 lg:hidden"
                        onClick={() => {
                            setMobileDropdown(null);
                            setMobileOpen(true);
                        }}
                        aria-label="Open menu"
                        aria-expanded={mobileOpen}
                    >
                        <HiOutlineMenuAlt3 />
                    </button>
                </div>
            </nav>
            </div>

            {/* ================= BACKDROP ================= */}
            <button
                type="button"
                ref={mobileBackdropRef}
                onClick={closeMobile}
                aria-label="Close menu"
                tabIndex={-1}
                className="invisible fixed inset-0 z-[99998] bg-black/60 backdrop-blur-sm lg:hidden"
            />

            {/* ================= MOBILE SIDEBAR ================= */}
            <aside
                ref={mobileMenuRef}
                aria-label="Mobile menu"
                className="hamburger invisible fixed right-0 top-0 z-[99999] flex h-[100dvh] w-full flex-col overflow-hidden bg-[#0f1014] text-white shadow-2xl sm:max-w-sm lg:hidden"
            >
                {/* soft orange glows */}
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_100%_0%,rgba(240,76,11,0.35),transparent_45%),radial-gradient(circle_at_0%_100%,rgba(240,76,11,0.18),transparent_45%)]" />

                <div className="relative flex h-24 shrink-0 items-center justify-between pl-6 pr-4 pt-4">
                    <Link
                        to="/"
                        aria-label="Lyrion Frame Arts home"
                        className="flex h-16 items-center rounded-xl bg-black px-2"
                        onClick={closeMobile}
                    >
                        <img
                            src={logo}
                            alt="Lyrion Frame Arts"
                            className="h-16 w-auto max-w-[150px] object-contain"
                        />
                    </Link>
                    <button
                        type="button"
                        onClick={closeMobile}
                        aria-label="Close menu"
                        className="flex h-[50px] w-[50px] items-center justify-center rounded-full bg-[#F04C0B] text-2xl text-white shadow-lg shadow-[#F04C0B]/40 transition active:scale-90"
                    >
                        <HiX />
                    </button>
                </div>

                <nav className="relative flex-1 overflow-y-auto overscroll-contain px-6 py-2">
                    {mobileLinks.map((link, index) => {
                        const number = String(index + 1).padStart(2, "0");

                        if (!link.items) {
                            return (
                                <div key={link.label} className="menu-item border-b border-white/10">
                                    <NavLink
                                        to={link.to}
                                        end
                                        onClick={closeMobile}
                                        className={({ isActive }) => mobileRowClass(isActive)}
                                    >
                                        <span className="w-6 text-[11px] font-bold text-[#F04C0B]">{number}</span>
                                        {link.label}
                                    </NavLink>
                                </div>
                            );
                        }

                        const open = mobileDropdown === link.key;
                        const groupActive = link.items.some((item) => location.pathname === item.to);

                        return (
                            <div key={link.key} className="menu-item border-b border-white/10">
                                <button
                                    type="button"
                                    onClick={() => toggleMobile(link.key)}
                                    aria-expanded={open}
                                    className={mobileRowClass(open || groupActive)}
                                >
                                    <span className="w-6 text-[11px] font-bold text-[#F04C0B]">{number}</span>
                                    {link.label}
                                    <span
                                        className={`ml-auto flex h-8 w-8 items-center justify-center rounded-full text-sm transition duration-300 ${
                                            open ? "rotate-180 bg-[#F04C0B] text-white" : "bg-white/10 text-white"
                                        }`}
                                    >
                                        <FaAngleDown />
                                    </span>
                                </button>

                                <div
                                    className={`grid transition-all duration-300 ease-out ${
                                        open ? "visible grid-rows-[1fr] opacity-100" : "invisible grid-rows-[0fr] opacity-0"
                                    }`}
                                >
                                    <div className="overflow-hidden">
                                        <div className="mb-4 ml-2.5 border-l border-[#F04C0B]/50 pl-4">
                                            {link.items.map((item) => (
                                                <NavLink
                                                    key={item.to}
                                                    to={item.to}
                                                    onClick={closeMobile}
                                                    className={({ isActive }) =>
                                                        `block rounded-lg px-3 py-2.5 text-[15px] font-medium transition-colors ${
                                                            isActive
                                                                ? "bg-[#F04C0B]/15 text-[#FF7A45]"
                                                                : "text-white/70 active:bg-white/10 active:text-white"
                                                        }`
                                                    }
                                                >
                                                    {item.label}
                                                </NavLink>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </nav>

                <div className="relative shrink-0 px-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-4">
                    <Link
                        to="/contact"
                        onClick={closeMobile}
                        className="menu-item flex w-full items-center justify-center rounded-full bg-[#F04C0B] py-3.5 text-sm font-bold text-white shadow-lg shadow-[#F04C0B]/30 transition active:scale-95"
                    >
                        Contact Us
                    </Link>
                    <div className="menu-item mt-5 flex justify-center gap-4">
                        {socialLinks.map(({ href, label, Icon }) => (
                            <a
                                key={label}
                                href={href}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={label}
                                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-lg text-white transition hover:border-[#F04C0B] hover:bg-[#F04C0B] active:scale-90"
                            >
                                <Icon />
                            </a>
                        ))}
                    </div>
                </div>
            </aside>
        </>
    );
}
