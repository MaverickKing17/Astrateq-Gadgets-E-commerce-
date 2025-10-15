import { useState } from "react";
import { CartSidebar } from "../CartSidebar";
import { Button } from "@/components/ui/button";

export default function CartSidebarExample() {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="min-h-screen bg-background">
      <Button onClick={() => setIsOpen(true)} className="m-4">
        Open Cart
      </Button>
      <CartSidebar isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </div>
  );
}