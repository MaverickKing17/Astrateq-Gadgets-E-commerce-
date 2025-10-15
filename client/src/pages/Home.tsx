import { useState } from "react";
import { HeroSection } from "@/components/HeroSection";
import { ProductShowcase } from "@/components/ProductShowcase";
import { ProductCard } from "@/components/ProductCard";
import { CartSidebar } from "@/components/CartSidebar";
import { SectionLight, SectionDark, SectionMuted } from "@/components/SectionWrappers";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Shield, Brain, AlertTriangle, Car, Building, Smartphone } from "lucide-react";
import { products } from "@/data/products";

export default function Home() {
  const [isCartOpen, setIsCartOpen] = useState(false);

  const handleAddToCart = (productId: string) => {
    console.log("Adding to cart:", productId);
    setIsCartOpen(true);
  };

  const featuredProducts = products.slice(0, 3);
  const showcaseProducts = products.slice(0, 4);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <HeroSection />

      {/* Product Showcases - Apple Style Alternating Sections */}
      {showcaseProducts.map((product, index) => {
        const themes = ["dark", "light", "dark", "light"] as const;
        const icons = ["brain", "shield", "alert", "shield"] as const;
        
        return (
          <ProductShowcase
            key={product.id}
            product={product}
            isReversed={index % 2 === 1}
            theme={themes[index]}
            icon={icons[index]}
          />
        );
      })}

      {/* Technology Section */}
      <SectionLight className="text-center">
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="space-y-6">
            <Badge variant="outline" className="text-sm">
              <Brain className="w-4 h-4 mr-2" />
              Professional-Grade AI
            </Badge>
            
            <h2 className="text-5xl lg:text-6xl font-thin tracking-tight">
              The Future of
              <br />
              <span className="font-light text-primary">Vehicle Intelligence</span>
            </h2>
            
            <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              Our AI doesn't just monitor—it learns, predicts, and protects. 
              Enterprise-level intelligence made accessible for everyday drivers.
            </p>
          </div>

          {/* Technology Features Grid */}
          <div className="grid md:grid-cols-3 gap-8 mt-16">
            <div className="space-y-4 text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto">
                <Brain className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Predictive Learning</h3>
              <p className="text-muted-foreground">
                AI that learns from millions of driving patterns to predict and prevent issues before they occur.
              </p>
            </div>
            
            <div className="space-y-4 text-center">
              <div className="w-16 h-16 bg-muted/50 rounded-2xl flex items-center justify-center mx-auto">
                <Shield className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-semibold">Professional Protection</h3>
              <p className="text-muted-foreground">
                Enterprise-grade safety systems adapted for personal vehicles and family fleets.
              </p>
            </div>
            
            <div className="space-y-4 text-center">
              <div className="w-16 h-16 bg-muted/50 rounded-2xl flex items-center justify-center mx-auto">
                <AlertTriangle className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-semibold">Real-Time Response</h3>
              <p className="text-muted-foreground">
                Instant analysis and response to changing road conditions and vehicle status.
              </p>
            </div>
          </div>
        </div>
      </SectionLight>

      {/* Featured Products Grid */}
      <SectionMuted id="products">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-thin tracking-tight mb-6">
            Featured AI Products
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Choose the AI intelligence that fits your driving needs. 
            Professional-grade technology for every vehicle and every driver.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {featuredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={handleAddToCart}
            />
          ))}
        </div>

        <div className="text-center">
          <Button size="lg" variant="outline" className="text-lg px-8 py-4">
            View All Products
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </SectionMuted>

      {/* Trust & Social Proof */}
      <SectionLight className="text-center">
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="space-y-6">
            <h2 className="text-4xl lg:text-5xl font-thin tracking-tight">
              Trusted by Drivers Worldwide
            </h2>
            
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div className="space-y-2">
                <div className="text-4xl font-bold text-primary">50,000+</div>
                <div className="text-muted-foreground">Protected Drivers</div>
              </div>
              <div className="space-y-2">
                <div className="text-4xl font-bold text-primary">2M+</div>
                <div className="text-muted-foreground">Miles Analyzed</div>
              </div>
              <div className="space-y-2">
                <div className="text-4xl font-bold text-primary">99.9%</div>
                <div className="text-muted-foreground">Uptime Reliability</div>
              </div>
            </div>
          </div>

          <div className="bg-card border border-card-border rounded-2xl p-8">
            <div className="space-y-4">
              <div className="flex justify-center">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="w-6 h-6 text-muted-foreground fill-current">★</div>
                ))}
              </div>
              <blockquote className="text-xl italic">
                "The ASTRA-AI Coach has completely transformed how I drive. 
                It's like having a professional driving instructor with me every day."
              </blockquote>
              <div className="font-semibold">Sarah M., Tesla Model 3 Owner</div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button size="lg" className="text-lg px-8 py-4">
              Start Your AI Journey
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <Button variant="outline" size="lg" className="text-lg px-8 py-4">
              30-Day Guarantee
            </Button>
          </div>
        </div>
      </SectionLight>

      {/* Cart Sidebar */}
      <CartSidebar isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </div>
  );
}