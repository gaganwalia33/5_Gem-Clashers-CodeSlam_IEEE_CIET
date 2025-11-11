import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";
import helmetOpenFace from "@/assets/helmet-open-face.png";
import helmetFullFace from "@/assets/helmet-full-face.png";

const ProductCategories = () => {
  return (
    <section id="products" className="py-20 bg-accent">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <p className="text-primary font-semibold tracking-wider uppercase">Product Categories</p>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">Choose Your Protection</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            From classic open-face designs to full-face racing helmets, we have the perfect fit for every rider.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Open Face Helmet */}
          <Card className="group overflow-hidden bg-card border-border hover:border-primary transition-all duration-300 hover:shadow-2xl">
            <div className="p-8 space-y-6">
              <div className="aspect-square relative overflow-hidden bg-background rounded-lg">
                <img
                  src={helmetOpenFace}
                  alt="Open Face Helmet"
                  className="w-full h-full object-contain transform group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4">
                  <span className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-semibold">
                    Popular
                  </span>
                </div>
              </div>
              
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-foreground">OPEN FACE HELMET</h3>
                <p className="text-muted-foreground">
                  Perfect for city cruising and vintage bikes. Lightweight design with maximum visibility and comfort for urban riders.
                </p>
                
                <div className="flex items-center justify-between pt-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Starting from</p>
                    <p className="text-3xl font-bold text-foreground"> ₹2129</p>
                  </div>
                  <Button className="bg-primary hover:bg-primary/90 text-primary-foreground group">
                    View Details
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </div>
            </div>
          </Card>

          {/* Full Face Helmet */}
          <Card className="group overflow-hidden bg-card border-border hover:border-primary transition-all duration-300 hover:shadow-2xl">
            <div className="p-8 space-y-6">
              <div className="aspect-square relative overflow-hidden bg-background rounded-lg">
                <img
                  src={helmetFullFace}
                  alt="Full Face Helmet"
                  className="w-full h-full object-contain transform group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4">
                  <span className="bg-secondary text-secondary-foreground px-3 py-1 rounded-full text-sm font-semibold">
                    Premium
                  </span>
                </div>
              </div>
              
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-foreground">FULL FACE HELMET</h3>
                <p className="text-muted-foreground">
                  Maximum protection for sport and touring riders. Advanced aerodynamics and premium materials for ultimate safety.
                </p>
                
                <div className="flex items-center justify-between pt-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Starting from</p>
                    <p className="text-3xl font-bold text-foreground"> ₹3249</p>
                  </div>
                  <Button className="bg-primary hover:bg-primary/90 text-primary-foreground group">
                    View Details
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default ProductCategories;
