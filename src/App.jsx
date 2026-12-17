
import { lazy, Suspense, useEffect, useState } from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";

const Home = lazy(() => import("./pages/Home"));
const About = lazy(() => import("./pages/About"));
const Contact = lazy(() => import("./pages/Contact"));
const Service = lazy(() => import("./pages/Service"));
const Work = lazy(() => import("./pages/Work"));
const Cinematography = lazy(() => import("./pages/Cinematography"));
const Commercial = lazy(() => import("./pages/Commercial"));
const Production = lazy(() => import("./pages/Production"));
const Portfolio = lazy(() => import("./pages/Portfolio"));
const Gallery = lazy(() => import("./pages/Gallery"));
const Video = lazy(() => import("./pages/Video"));

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import GoToTop from "./components/GoToTop";
import LogoLoader from "./components/LogoLoader";
import ScrollToTop from "./components/ScrollToTop";


const PageFallback = () => (
  <div role="status" className="grid min-h-screen place-items-center bg-[#0b0b0d]">
    <span className="h-10 w-10 animate-spin rounded-full border-2 border-white/15 border-t-[#F04C0B]" />
    <span className="sr-only">Loading page</span>
  </div>
);

const App = () => {
  const [splash, setSplash] = useState("show"); // show → fade → done

  useEffect(() => {
    const fade = setTimeout(() => setSplash("fade"), 3200);
    const done = setTimeout(() => setSplash("done"), 3700);
    return () => {
      clearTimeout(fade);
      clearTimeout(done);
    };
  }, []);

  return (
    <Router>
      <ScrollToTop />

      {splash !== "done" && (
        <div
          className={`relative z-[10000] transition-opacity duration-500 ${
            splash === "fade" ? "pointer-events-none opacity-0" : "opacity-100"
          }`}
        >
          <LogoLoader />
        </div>
      )}

      <Navbar />
      <GoToTop />

      <Suspense fallback={<PageFallback />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/service" element={<Service />} />
          <Route path="/work" element={<Work />} />
          <Route path="/cinematography" element={<Cinematography />} />
          <Route path="/commercial" element={<Commercial />} />
          <Route path="/production" element={<Production />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/video" element={<Video />} />
        </Routes>
      </Suspense>

      <Footer />
    </Router>
  );
};

export default App;