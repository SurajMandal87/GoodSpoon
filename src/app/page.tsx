import HeroSection from "@/components/HeroSection";
import FeaturedDishes from "@/components/FeaturedDishes";
import AboutPreview from "@/components/AboutPreview";
import WhyChooseUs from "@/components/WhyChooseUs";
import Testimonials from "@/components/Testimonials";
import GalleryPreview from "@/components/GalleryPreview";
import ReservationCTA from "@/components/ReservationCTA";
import FAQAccordion from "@/components/FAQAccordion";
import MapSection from "@/components/MapSection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <FeaturedDishes />
      <AboutPreview />
      <WhyChooseUs />
      <Testimonials />
      <GalleryPreview />
      <ReservationCTA />
      <FAQAccordion />
      <MapSection />
    </>
  );
}
