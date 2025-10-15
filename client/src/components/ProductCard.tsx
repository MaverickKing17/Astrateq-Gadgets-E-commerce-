import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, Plus } from "lucide-react";
import { Link } from "wouter";
import type { Product } from "@shared/schema";

interface ProductCardProps {
  product: Product;
  onAddToCart?: (productId: string) => void;
}

export function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const handleAddToCart = () => {
    console.log(`Adding product ${product.id} to cart`);
    onAddToCart?.(product.id);
  };

  const formatPrice = (price: string) => {
    return parseFloat(price).toFixed(0);
  };

  return (
    <Card className="group hover-elevate transition-all duration-300 border-card-border bg-card">
      <CardContent className="p-6">
        {/* Product Image */}
        <div className="aspect-square mb-6 flex items-center justify-center bg-muted/20 rounded-lg overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
            data-testid={`img-product-${product.id}`}
          />
        </div>

        {/* Category Badge */}
        <Badge
          variant="secondary"
          className="mb-3 text-xs"
          data-testid={`badge-category-${product.id}`}
        >
          {product.category}
        </Badge>

        {/* Product Name */}
        <h3
          className="text-xl font-semibold mb-3 line-clamp-2"
          data-testid={`text-product-name-${product.id}`}
        >
          {product.name}
        </h3>

        {/* Description */}
        <p
          className="text-muted-foreground text-sm mb-4 line-clamp-3"
          data-testid={`text-description-${product.id}`}
        >
          {product.description}
        </p>

        {/* Rating */}
        <div className="flex items-center mb-4">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className="w-4 h-4 fill-current text-muted-foreground"
              />
            ))}
          </div>
          <span className="text-sm text-muted-foreground ml-2">4.9 (124)</span>
        </div>

        {/* Features */}
        <div className="space-y-1 mb-4">
          {product.features.slice(0, 3).map((feature, index) => (
            <div
              key={index}
              className="text-xs text-muted-foreground flex items-center"
            >
              <div className="w-1 h-1 bg-primary rounded-full mr-2" />
              {feature}
            </div>
          ))}
        </div>
      </CardContent>

      <CardFooter className="p-6 pt-0 flex flex-col gap-4">
        {/* Pricing */}
        <div className="w-full">
          <div className="flex items-baseline gap-2">
            <span
              className="text-2xl font-bold"
              data-testid={`text-price-${product.id}`}
            >
              ${formatPrice(product.price)}
            </span>
            {product.monthlyPrice && (
              <>
                <span className="text-muted-foreground">+</span>
                <span
                  className="text-lg font-medium text-muted-foreground"
                  data-testid={`text-monthly-price-${product.id}`}
                >
                  ${formatPrice(product.monthlyPrice)}/month
                </span>
              </>
            )}
          </div>
          {product.monthlyPrice && (
            <p className="text-xs text-muted-foreground mt-1">
              Device + AI subscription
            </p>
          )}
        </div>

        {/* Actions */}
        <div className="flex gap-2 w-full">
          <Button
            className="flex-1"
            onClick={handleAddToCart}
            data-testid={`button-add-to-cart-${product.id}`}
          >
            <Plus className="w-4 h-4 mr-2" />
            Add to Cart
          </Button>
          <Link href={`/product/${product.id}`}>
            <Button
              variant="outline"
              className="flex-1 w-full"
              data-testid={`button-learn-more-${product.id}`}
            >
              Learn More
            </Button>
          </Link>
        </div>
      </CardFooter>
    </Card>
  );
}