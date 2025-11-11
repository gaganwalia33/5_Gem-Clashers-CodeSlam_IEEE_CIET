import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import helmetHero from "@/assets/helmet-hero.png";
import helmetOpenFace from "@/assets/helmet-open-face.png";
import helmetFullFace from "@/assets/helmet-full-face.png";
import helmetSport from "@/assets/helmet-sport.png";

const products = [
  { id: 1, name: "Racing Pro", price: " ₹2299", image: helmetHero },
  { id: 2, name: "Urban Cruiser", price: " ₹3149", image: helmetOpenFace },
  { id: 3, name: "Carbon Elite", price: " ₹8399", image: helmetFullFace },
  { id: 4, name: "Sport GT", price: " ₹3279", image: helmetSport },
  { id: 5, name: "Classic Retro", price: " ₹4179", image: helmetOpenFace },
];

const ProductCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(2);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? products.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === products.length - 1 ? 0 : prev + 1));
  };

  const getVisibleProducts = () => {
    const visible = [];
    for (let i = -2; i <= 2; i++) {
      const index = (currentIndex + i + products.length) % products.length;
      visible.push({ ...products[index], offset: i });
    }
    return visible;
  };

  return (
    <section className="py-20 bg-background overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <p className="text-primary font-semibold tracking-wider uppercase">Featured Collection</p>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">Premium Helmets</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Explore our curated selection of top-rated motorcycle helmets
          </p>
        </div>

        <div className="relative h-[500px] flex items-center justify-center">
          {/* Products */}
          <div className="relative w-full flex items-center justify-center">
            {getVisibleProducts().map((product, idx) => {
              const scale = product.offset === 0 ? 1.2 : 0.7;
              const opacity = Math.abs(product.offset) <= 1 ? 1 : 0.3;
              const zIndex = 5 - Math.abs(product.offset);
              const translateX = product.offset * 280;

              return (
                <div
                  key={`${product.id}-${idx}`}
                  className="absolute transition-all duration-500 ease-out"
                  style={{
                    transform: `translateX(${translateX}px) scale(${scale})`,
                    opacity,
                    zIndex,
                  }}
                >
                  <div className="bg-card rounded-2xl p-8 shadow-xl border border-border w-64">
                    <div className="aspect-square bg-background rounded-lg mb-4 overflow-hidden">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <h3 className="text-xl font-bold text-center text-foreground">{product.name}</h3>
                    <p className="text-2xl font-bold text-center text-primary mt-2">{product.price}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Navigation Buttons */}
          <Button
            variant="outline"
            size="icon"
            className="absolute left-4 z-20 bg-card hover:bg-primary hover:text-primary-foreground border-primary"
            onClick={handlePrev}
          >
            <ChevronLeft className="w-6 h-6" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="absolute right-4 z-20 bg-card hover:bg-primary hover:text-primary-foreground border-primary"
            onClick={handleNext}
          >
            <ChevronRight className="w-6 h-6" />
          </Button>
        </div>

        {/* Dots indicator */}
        <div className="flex justify-center gap-2 mt-8">
          {products.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`w-2 h-2 rounded-full transition-all ${
                idx === currentIndex ? "bg-primary w-8" : "bg-muted"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductCarousel;
