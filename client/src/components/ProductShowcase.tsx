import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Shield, Brain, AlertTriangle } from "lucide-react";
import type { Product } from "@shared/schema";

interface ProductShowcaseProps {
  product: Product;
  isReversed?: boolean;
  theme?: "light" | "dark";
  icon?: "shield" | "brain" | "alert";
}

export function ProductShowcase({
  product,
  isReversed = false,
  theme = "light",
  icon = "brain"
}: ProductShowcaseProps) {
  const IconComponent = {
    shield: Shield,
    brain: Brain,
    alert: AlertTriangle
  }[icon];

  const themeClasses = theme === "dark" 
    ? "bg-gradient-to-br from-slate-900 to-black text-white"
    : "bg-gradient-to-br from-white to-slate-50 text-foreground";

  const formatPrice = (price: string) => {
    return parseFloat(price).toFixed(0);
  };

  return (
    <section className={`py-24 ${themeClasses}`}>
      <div className="container mx-auto px-4">
        <div className={`flex flex-col lg:flex-row items-center gap-16 ${isReversed ? 'lg:flex-row-reverse' : ''}`}>
          {/* Content */}
          <div className="flex-1 space-y-8">
            <div className="space-y-4">
              <Badge
                variant={theme === "dark" ? "outline" : "secondary"}
                className="text-sm"
                data-testid={`badge-showcase-category-${product.id}`}
              >
                <IconComponent className="w-4 h-4 mr-2" />
                {product.category}
              </Badge>
              
              <h2
                className="text-5xl lg:text-7xl font-thin tracking-tight"
                data-testid={`text-showcase-title-${product.id}`}
              >
                {product.name}
              </h2>
              
              <p
                className={`text-xl leading-relaxed max-w-lg ${
                  theme === "dark" ? "text-white/80" : "text-muted-foreground"
                }`}
                data-testid={`text-showcase-description-${product.id}`}
              >
                {product.description}
              </p>
            </div>

            {/* Features */}
            <div className="space-y-3">
              {product.features.slice(0, 4).map((feature, index) => (
                <div
                  key={index}
                  className={`flex items-center text-lg ${
                    theme === "dark" ? "text-white/90" : "text-foreground"
                  }`}
                >
                  <div className="w-2 h-2 bg-primary rounded-full mr-4" />
                  {feature}
                </div>
              ))}
            </div>

            {/* Pricing */}
            <div className="space-y-2">
              <div className="flex items-baseline gap-3">
                <span
                  className="text-4xl font-bold"
                  data-testid={`text-showcase-price-${product.id}`}
                >
                  ${formatPrice(product.price)}
                </span>
                {product.monthlyPrice && (
                  <>
                    <span className={theme === "dark" ? "text-white/60" : "text-muted-foreground"}>
                      +
                    </span>
                    <span
                      className="text-2xl font-semibold text-chart-2"
                      data-testid={`text-showcase-monthly-${product.id}`}
                    >
                      ${formatPrice(product.monthlyPrice)}/month
                    </span>
                  </>
                )}
              </div>
              {product.monthlyPrice && (
                <p className={`text-sm ${theme === "dark" ? "text-white/60" : "text-muted-foreground"}`}>
                  Professional-grade AI subscription included
                </p>
              )}
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="text-lg px-8 py-4"
                data-testid={`button-showcase-buy-${product.id}`}
              >
                Add to Cart
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              <Button
                variant={theme === "dark" ? "outline" : "secondary"}
                size="lg"
                className={`text-lg px-8 py-4 ${
                  theme === "dark" 
                    ? "bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20" 
                    : ""
                }`}
                data-testid={`button-showcase-learn-${product.id}`}
              >
                Learn More
              </Button>
            </div>
          </div>

          {/* Product Image */}
          <div className="flex-1 flex justify-center">
            <div className="relative">
              <div className={`w-96 h-96 rounded-2xl flex items-center justify-center ${
                theme === "dark" ? "bg-white/5" : "bg-white"
              } shadow-2xl`}>
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-80 h-80 object-contain"
                  data-testid={`img-showcase-${product.id}`}
                />
              </div>
              {/* Glow effect */}
              <div className="absolute inset-0 bg-primary/20 rounded-2xl blur-3xl -z-10 opacity-30" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}