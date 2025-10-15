import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import heroImage from "@assets/generated_images/AI_vehicle_hero_background_97c9fe80.png";

export function HeroSection() {
  const scrollToProducts = () => {
    const element = document.getElementById("products");
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-background">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="AI-powered vehicle on modern highway"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
        <h1 className="text-6xl md:text-8xl font-thin mb-6 tracking-tight leading-none">
          Drive Safer.
          <br />
          <span className="font-light">Drive Smarter.</span>
        </h1>
        
        <p className="text-xl md:text-2xl font-light mb-12 text-white/90 max-w-2xl mx-auto leading-relaxed">
          Professional-grade AI vehicle intelligence for everyday drivers.
          Predictive technology that learns, protects, and optimizes every journey.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button
            size="lg"
            className="text-lg px-8 py-4 bg-primary hover:bg-primary/90 text-primary-foreground"
            data-testid="button-explore-products"
            onClick={scrollToProducts}
          >
            Explore AI Products
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="text-lg px-8 py-4 bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20"
            data-testid="button-watch-demo"
          >
            Watch Demo
          </Button>
        </div>

        <div className="mt-16 text-sm text-white/70">
          Trusted by 50,000+ drivers worldwide
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <Button
          variant="ghost"
          size="icon"
          className="text-white/70 hover:text-white"
          onClick={scrollToProducts}
          data-testid="button-scroll-down"
        >
          <ChevronDown className="w-6 h-6" />
        </Button>
      </div>
    </section>
  );
}