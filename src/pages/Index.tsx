import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ProductCategories from "@/components/ProductCategories";
import ProductCarousel from "@/components/ProductCarousel";
import LifestyleGallery from "@/components/LifestyleGallery";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <ProductCategories />
      <ProductCarousel />
      <LifestyleGallery />
      <Footer />
    </div>
  );
};

export default Index;
