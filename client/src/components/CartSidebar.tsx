import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { X, Plus, Minus, ShoppingBag } from "lucide-react";
import type { Product } from "@shared/schema";

interface CartItem {
  product: Product;
  quantity: number;
}

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CartSidebar({ isOpen, onClose }: CartSidebarProps) {
  // TODO: remove mock functionality
  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      product: {
        id: "1",
        name: "ASTRA-AI Driver Coach",
        price: "299.00",
        monthlyPrice: "12.99",
        description: "AI-powered real-time driving optimization",
        category: "AI Safety",
        features: [],
        image: "/api/placeholder/200/200",
        inStock: true
      },
      quantity: 1
    }
  ]);

  const updateQuantity = (productId: string, newQuantity: number) => {
    if (newQuantity === 0) {
      setCartItems(items => items.filter(item => item.product.id !== productId));
    } else {
      setCartItems(items =>
        items.map(item =>
          item.product.id === productId
            ? { ...item, quantity: newQuantity }
            : item
        )
      );
    }
  };

  const calculateSubtotal = () => {
    return cartItems.reduce((total, item) => {
      return total + (parseFloat(item.product.price) * item.quantity);
    }, 0);
  };

  const calculateMonthlyTotal = () => {
    return cartItems.reduce((total, item) => {
      const monthlyPrice = item.product.monthlyPrice ? parseFloat(item.product.monthlyPrice) : 0;
      return total + (monthlyPrice * item.quantity);
    }, 0);
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/50 z-40"
        onClick={onClose}
        data-testid="cart-overlay"
      />

      {/* Sidebar */}
      <div className="fixed right-0 top-0 h-full w-96 bg-background border-l border-border z-50 flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5" />
            <h2 className="text-lg font-semibold" data-testid="text-cart-title">
              Cart ({cartItems.length})
            </h2>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            data-testid="button-close-cart"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {cartItems.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <ShoppingBag className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>Your cart is empty</p>
            </div>
          ) : (
            cartItems.map((item) => (
              <Card key={item.product.id} className="bg-card">
                <CardContent className="p-4">
                  <div className="flex gap-4">
                    {/* Product Image */}
                    <div className="w-16 h-16 bg-muted rounded-lg flex items-center justify-center">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-full h-full object-contain rounded-lg"
                        data-testid={`img-cart-item-${item.product.id}`}
                      />
                    </div>

                    {/* Product Info */}
                    <div className="flex-1 space-y-2">
                      <h3
                        className="font-medium text-sm leading-tight"
                        data-testid={`text-cart-item-name-${item.product.id}`}
                      >
                        {item.product.name}
                      </h3>
                      
                      <div className="flex items-center gap-2">
                        <Badge variant="secondary" className="text-xs">
                          {item.product.category}
                        </Badge>
                      </div>

                      <div className="flex items-center justify-between">
                        {/* Quantity Controls */}
                        <div className="flex items-center gap-2">
                          <Button
                            variant="outline"
                            size="icon"
                            className="w-8 h-8"
                            onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                            data-testid={`button-decrease-${item.product.id}`}
                          >
                            <Minus className="w-3 h-3" />
                          </Button>
                          <span
                            className="w-8 text-center text-sm font-medium"
                            data-testid={`text-quantity-${item.product.id}`}
                          >
                            {item.quantity}
                          </span>
                          <Button
                            variant="outline"
                            size="icon"
                            className="w-8 h-8"
                            onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                            data-testid={`button-increase-${item.product.id}`}
                          >
                            <Plus className="w-3 h-3" />
                          </Button>
                        </div>

                        {/* Price */}
                        <div className="text-right">
                          <div
                            className="font-semibold"
                            data-testid={`text-cart-item-price-${item.product.id}`}
                          >
                            ${(parseFloat(item.product.price) * item.quantity).toFixed(0)}
                          </div>
                          {item.product.monthlyPrice && (
                            <div
                              className="text-xs text-chart-2"
                              data-testid={`text-cart-item-monthly-${item.product.id}`}
                            >
                              +${(parseFloat(item.product.monthlyPrice) * item.quantity).toFixed(2)}/mo
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>

        {/* Footer */}
        {cartItems.length > 0 && (
          <div className="border-t border-border p-6 space-y-4">
            {/* Totals */}
            <div className="space-y-2">
              <div className="flex justify-between">
                <span>Device Total:</span>
                <span
                  className="font-semibold"
                  data-testid="text-device-total"
                >
                  ${calculateSubtotal().toFixed(0)}
                </span>
              </div>
              {calculateMonthlyTotal() > 0 && (
                <div className="flex justify-between">
                  <span>Monthly AI Services:</span>
                  <span
                    className="font-semibold text-chart-2"
                    data-testid="text-monthly-total"
                  >
                    ${calculateMonthlyTotal().toFixed(2)}/month
                  </span>
                </div>
              )}
              <Separator />
              <div className="flex justify-between text-lg font-bold">
                <span>Today's Total:</span>
                <span data-testid="text-total">${calculateSubtotal().toFixed(0)}</span>
              </div>
            </div>

            {/* Checkout Button */}
            <Button
              className="w-full"
              size="lg"
              data-testid="button-checkout"
            >
              Proceed to Checkout
            </Button>
            
            <p className="text-xs text-center text-muted-foreground">
              AI subscriptions start after device activation
            </p>
          </div>
        )}
      </div>
    </>
  );
}