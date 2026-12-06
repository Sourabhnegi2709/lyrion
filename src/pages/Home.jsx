
import BannerHero from "../components/BannerHero"
import ImageSlider from "../components/ImageSlider"
import Cards from "../components/cards"
import CTASection from "../components/CTASection";
import VideoShowcase from "../components/VideoShowcase";

export default function Home() {
  return (
    <main>
      <BannerHero />
      {/* <AboutStats /> */}
      <VideoShowcase
        eyebrow="Showreel"
        title="Stories made to move."
        subtitle="Hover over a frame or select a card to preview our recent work."
      />
      <ImageSlider />
      <Cards />
      <CTASection />
    </main>
  )
}