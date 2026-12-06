// src/App.jsx
import { lazy, Suspense } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";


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
import ScrollToTop from "./components/ScrollToTop";
const App = () => {
  
  return (
    <Router>
      <ScrollToTop />
      <Navbar/>
      <GoToTop />

      <Suspense fallback={null}>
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


          {/* not found */}
          {/* <Route path="*" element={<NotFound />} /> */}
        </Routes>
      </Suspense>

      <Footer/>
      {/* <GoToTop /> */}
    </Router>
  );
};

export default App;