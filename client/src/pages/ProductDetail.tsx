import { useRoute } from "wouter";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { SectionLight, SectionDark } from "@/components/SectionWrappers";
import { ArrowLeft, ShoppingCart, Check, Star, Shield, Zap, Truck } from "lucide-react";
import { getProductById } from "@/data/products";
import { Link } from "wouter";
import { useToast } from "@/hooks/use-toast";

export default function ProductDetail() {
  const [, params] = useRoute("/product/:id");
  const { toast } = useToast();
  const [selectedImage, setSelectedImage] = useState(0);
  
  const product = params?.id ? getProductById(params.id) : null;

  if (!product) {
    return (
      <SectionLight className="text-center">
        <div className="max-w-2xl mx-auto space-y-6">
          <h1 className="text-4xl font-thin">Product Not Found</h1>
          <p className="text-xl text-muted-foreground">
            The product you're looking for doesn't exist.
          </p>
          <Link href="/">
            <Button variant="outline" className="text-lg px-8 py-4">
              <ArrowLeft className="w-5 h-5 mr-2" />
              Back to Home
            </Button>
          </Link>
        </div>
      </SectionLight>
    );
  }

  const handleAddToCart = () => {
    toast({
      title: "Added to Cart",
      description: `${product.name} has been added to your cart.`,
    });
  };

  const formatPrice = (price: string) => {
    return parseFloat(price).toFixed(0);
  };

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section with Product */}
      <SectionLight>
        <div className="max-w-6xl mx-auto">
          {/* Breadcrumb */}
          <div className="mb-8">
            <Link href="/">
              <Button variant="ghost" className="text-muted-foreground hover:text-foreground p-0">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Products
              </Button>
            </Link>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Product Image */}
            <div className="space-y-4">
              <div className="aspect-square bg-muted/20 rounded-2xl overflow-hidden flex items-center justify-center">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-contain p-8"
                  data-testid="img-product-detail"
                />
              </div>
              
              {/* Additional product images placeholder */}
              <div className="flex gap-2">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className={`w-16 h-16 bg-muted/20 rounded-lg cursor-pointer border-2 transition-colors ${
                      selectedImage === i - 1 ? 'border-primary' : 'border-transparent'
                    }`}
                    onClick={() => setSelectedImage(i - 1)}
                  />
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge variant="outline" className="text-sm">
                  {product.category}
                </Badge>
                
                <h1 className="text-4xl lg:text-5xl font-thin tracking-tight leading-tight">
                  {product.name}
                </h1>
                
                <p className="text-xl text-muted-foreground leading-relaxed">
                  {product.description}
                </p>
              </div>

              {/* Pricing */}
              <div className="space-y-4">
                <div className="flex items-baseline gap-4">
                  <span className="text-4xl font-thin">
                    ${formatPrice(product.price)}
                  </span>
                  {product.monthlyPrice && parseFloat(product.monthlyPrice) > 0 && (
                    <div className="text-lg text-muted-foreground">
                      + ${formatPrice(product.monthlyPrice)}/month
                    </div>
                  )}
                </div>
                
                {product.monthlyPrice && parseFloat(product.monthlyPrice) > 0 && (
                  <p className="text-sm text-muted-foreground">
                    One-time device cost plus monthly AI service subscription
                  </p>
                )}
              </div>

              {/* Add to Cart */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  className="flex-1 text-lg px-8 py-4"
                  onClick={handleAddToCart}
                  data-testid="button-add-to-cart-detail"
                >
                  <ShoppingCart className="w-5 h-5 mr-2" />
                  Add to Cart
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="flex-1 text-lg px-8 py-4"
                  data-testid="button-try-demo"
                >
                  Try Demo
                </Button>
              </div>

              {/* Key Benefits */}
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm">
                  <div className="w-5 h-5 bg-primary/10 rounded-full flex items-center justify-center">
                    <Check className="w-3 h-3 text-primary" />
                  </div>
                  <span>30-day money-back guarantee</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <div className="w-5 h-5 bg-primary/10 rounded-full flex items-center justify-center">
                    <Truck className="w-3 h-3 text-primary" />
                  </div>
                  <span>Free shipping and professional installation</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <div className="w-5 h-5 bg-primary/10 rounded-full flex items-center justify-center">
                    <Shield className="w-3 h-3 text-primary" />
                  </div>
                  <span>Enterprise-grade security and privacy</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </SectionLight>

      {/* Features & Specifications */}
      <SectionDark>
        <div className="max-w-4xl mx-auto text-center space-y-16">
          <div className="space-y-6">
            <h2 className="text-4xl lg:text-5xl font-thin tracking-tight">
              Advanced Features
            </h2>
            <p className="text-xl text-background/80 max-w-2xl mx-auto">
              Professional-grade AI technology designed for everyday drivers.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {product.features.map((feature, index) => (
              <div key={index} className="space-y-4 text-center">
                <div className="w-16 h-16 bg-background/10 rounded-2xl flex items-center justify-center mx-auto">
                  <Zap className="w-8 h-8 text-background/80" />
                </div>
                <h3 className="text-lg font-semibold text-background">
                  {feature}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </SectionDark>

      {/* Reviews & Social Proof */}
      <SectionLight>
        <div className="max-w-4xl mx-auto text-center space-y-12">
          <div className="space-y-6">
            <h2 className="text-4xl lg:text-5xl font-thin tracking-tight">
              Customer Reviews
            </h2>
            
            <div className="flex justify-center items-center gap-2 mb-8">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 fill-current text-muted-foreground" />
              ))}
              <span className="text-lg font-semibold ml-2">4.9 out of 5</span>
              <span className="text-muted-foreground">(124 reviews)</span>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card>
              <CardContent className="p-6 space-y-4">
                <div className="flex justify-center">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current text-muted-foreground" />
                  ))}
                </div>
                <blockquote className="italic">
                  "This device has completely changed how I drive. The AI coaching is incredibly helpful."
                </blockquote>
                <div className="text-sm font-semibold text-muted-foreground">
                  Michael R., Professional Driver
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6 space-y-4">
                <div className="flex justify-center">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current text-muted-foreground" />
                  ))}
                </div>
                <blockquote className="italic">
                  "The predictive maintenance saved me from a costly breakdown. Worth every penny."
                </blockquote>
                <div className="text-sm font-semibold text-muted-foreground">
                  Sarah L., Tesla Owner
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-4">
            <Button size="lg" className="text-lg px-8 py-4">
              Get {product.name}
              <ShoppingCart className="w-5 h-5 ml-2" />
            </Button>
            <p className="text-sm text-muted-foreground">
              30-day money-back guarantee • Free shipping • Professional installation
            </p>
          </div>
        </div>
      </SectionLight>
    </div>
  );
}