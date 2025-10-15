import { ProductCard } from "../ProductCard";
import type { Product } from "@shared/schema";
import driverCoachImage from "@assets/generated_images/ASTRA-AI_Driver_Coach_product_b750238d.png";

export default function ProductCardExample() {
  const mockProduct: Product = {
    id: "1",
    name: "ASTRA-AI Driver Coach",
    price: "299.00",
    monthlyPrice: "12.99",
    description: "AI-powered real-time driving optimization with voice coaching. 4K dash cam with computer vision and predictive accident prevention.",
    category: "AI Safety",
    features: [
      "Real-time AI coaching",
      "4K computer vision camera",
      "Predictive accident prevention",
      "Insurance score improvement"
    ],
    image: driverCoachImage,
    inStock: true
  };

  const handleAddToCart = (productId: string) => {
    console.log("Added to cart:", productId);
  };

  return (
    <div className="p-8 bg-background">
      <ProductCard product={mockProduct} onAddToCart={handleAddToCart} />
    </div>
  );
}