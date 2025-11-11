import lifestyle1 from "@/assets/lifestyle-1.jpg";
import lifestyle2 from "@/assets/lifestyle-2.jpg";

const LifestyleGallery = () => {
  return (
    <section id="gallery" className="py-20 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <p className="text-primary font-semibold tracking-wider uppercase">Lifestyle</p>
          <h2 className="text-4xl md:text-5xl font-bold text-secondary-foreground">
            Ride With Confidence
          </h2>
          <p className="text-secondary-foreground/80 max-w-2xl mx-auto">
            Join thousands of riders who trust our helmets for their daily adventures
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto">
          <div className="group relative overflow-hidden rounded-2xl aspect-[4/3] cursor-pointer">
            <img
              src={lifestyle1}
              alt="Motorcycle rider in action"
              className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="absolute bottom-0 left-0 p-8">
                <h3 className="text-2xl font-bold text-white mb-2">On The Road</h3>
                <p className="text-white/90">Experience the thrill of the ride</p>
              </div>
            </div>
          </div>

          <div className="group relative overflow-hidden rounded-2xl aspect-[4/3] cursor-pointer">
            <img
              src={lifestyle2}
              alt="Helmet closeup at sunset"
              className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="absolute bottom-0 left-0 p-8">
                <h3 className="text-2xl font-bold text-white mb-2">Golden Hour</h3>
                <p className="text-white/90">Style meets safety</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 max-w-6xl mx-auto">
          <div className="aspect-square bg-secondary-foreground/10 rounded-lg overflow-hidden">
            <img
              src={lifestyle1}
              alt="Gallery thumbnail"
              className="w-full h-full object-cover opacity-70 hover:opacity-100 transition-opacity cursor-pointer"
            />
          </div>
          <div className="aspect-square bg-secondary-foreground/10 rounded-lg overflow-hidden">
            <img
              src={lifestyle2}
              alt="Gallery thumbnail"
              className="w-full h-full object-cover opacity-70 hover:opacity-100 transition-opacity cursor-pointer"
            />
          </div>
          <div className="aspect-square bg-secondary-foreground/10 rounded-lg overflow-hidden">
            <img
              src={lifestyle1}
              alt="Gallery thumbnail"
              className="w-full h-full object-cover opacity-70 hover:opacity-100 transition-opacity cursor-pointer"
            />
          </div>
          <div className="aspect-square bg-secondary-foreground/10 rounded-lg overflow-hidden">
            <img
              src={lifestyle2}
              alt="Gallery thumbnail"
              className="w-full h-full object-cover opacity-70 hover:opacity-100 transition-opacity cursor-pointer"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default LifestyleGallery;
