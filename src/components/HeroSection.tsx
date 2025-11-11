import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import helmetHero from "@/assets/helmet-hero.png";

const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-[90vh] flex items-center overflow-hidden bg-background">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-background" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8 animate-fade-in">
            <div className="space-y-4">
              <p className="text-primary font-semibold tracking-wider uppercase text-sm md:text-base">
                Premium Protection Since 2025
              </p>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight">
                CUB-07
                <br />
                <span className="text-primary">DECOR</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground max-w-lg">
                Experience the perfect blend of safety and style with our cutting-edge motorsport helmet technology.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground group">
                Explore Collection
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                Learn More
              </Button>
            </div>

            <div className="flex gap-8 pt-4">
              <div>
                <p className="text-3xl font-bold text-foreground">500+</p>
                <p className="text-muted-foreground">Models</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-foreground">50K+</p>
                <p className="text-muted-foreground">Happy Riders</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-foreground">5★</p>
                <p className="text-muted-foreground">Safety Rating</p>
              </div>
            </div>
          </div>

          {/* Right Content - 3D Helmet */}
          <div className="relative">
            <div className="relative z-10 transform hover:scale-105 transition-transform duration-500">
              <img
                src={helmetHero}
                alt="CUB-07 DECOR Racing Helmet"
                className="w-full h-auto drop-shadow-2xl"
              />
            </div>
            {/* Decorative circles */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-primary/10 rounded-full blur-3xl -z-10 animate-pulse" />
            <div className="absolute top-1/4 right-0 w-32 h-32 bg-primary/20 rounded-full blur-2xl" />
            <div className="absolute bottom-1/4 left-0 w-40 h-40 bg-primary/15 rounded-full blur-3xl" />
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary rounded-full flex justify-center">
          <div className="w-1 h-3 bg-primary rounded-full mt-2" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
