
import BannerHero from "../components/BannerHero"
import ImageSlider from "../components/ImageSlider"
import Cards from "../components/cards"
import Showreel from "../components/Showreel";
import CTASection from "../components/CTASection";

export default function Home() {
  return (
    <main>
      <BannerHero />
      {/* <AboutStats /> */}
      <Showreel />
      <ImageSlider />
      <Cards />
      <CTASection />
    </main>
  )
}