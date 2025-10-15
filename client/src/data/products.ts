import type { Product } from "@shared/schema";
import driverCoachImage from "@assets/generated_images/ASTRA-AI_Driver_Coach_product_b750238d.png";
import maintenanceAIImage from "@assets/generated_images/ASTRA-PREDICT_Maintenance_AI_device_a46237d7.png";
import emergencyAIImage from "@assets/generated_images/ASTRA-GUARD_Emergency_AI_beacon_152a2d04.png";
import teslaProImage from "@assets/generated_images/ASTRA-TESLA_Pro_Enhancement_device_4c2e11c3.png";
import commercialImage from "@assets/generated_images/ASTRA-COMMERCIAL_Fleet_device_91ca69c2.png";
import fleetAppImage from "@assets/generated_images/ASTRA-INSIGHT_app_interface_b94bd4df.png";

// TODO: remove mock functionality - replace with real data from API
export const products: Product[] = [
  {
    id: "astra-ai-driver-coach",
    name: "ASTRA-AI Driver Coach",
    price: "299.00",
    monthlyPrice: "12.99",
    description: "AI-powered real-time driving optimization with voice coaching. 4K dash cam with computer vision and predictive accident prevention. Insurance score improvement through verified safer driving.",
    category: "AI Safety Coach",
    features: [
      "Real-time AI voice coaching",
      "4K computer vision camera",
      "Predictive accident prevention",
      "Insurance score improvement",
      "Professional-grade aluminum housing",
      "Blue LED status indicator"
    ],
    image: driverCoachImage,
    inStock: true
  },
  {
    id: "astra-predict-maintenance",
    name: "ASTRA-PREDICT Maintenance AI",
    price: "199.00",
    monthlyPrice: "14.99",
    description: "Predicts vehicle failures 2-8 weeks before they occur using AI diagnostics. Natural language explanations of vehicle issues in plain English. Automatic service scheduling with local mechanics.",
    category: "Predictive Maintenance",
    features: [
      "Predicts failures 2-8 weeks early",
      "Plain English explanations",
      "Automatic service scheduling",
      "OBD2 diagnostic integration",
      "Magnetic sensor pod included",
      "Blue status LED indicator"
    ],
    image: maintenanceAIImage,
    inStock: true
  },
  {
    id: "astra-guard-emergency",
    name: "ASTRA-GUARD Emergency AI",
    price: "249.00",
    monthlyPrice: "8.99",
    description: "AI crash detection with contextual emergency response. Automatically calls 911, family, or roadside assistance based on severity. Real-time medical information relay to first responders.",
    category: "Emergency Response",
    features: [
      "AI crash detection",
      "Contextual emergency response",
      "Automatic 911 calling",
      "Family notification system",
      "Medical info relay",
      "Shock-resistant design"
    ],
    image: emergencyAIImage,
    inStock: true
  },
  {
    id: "astra-insight-fleet",
    name: "ASTRA-INSIGHT Fleet Manager",
    price: "0.00",
    monthlyPrice: "19.99",
    description: "Multi-vehicle AI monitoring for families with 2+ cars. Teen driver coaching with parent notifications. Predictive maintenance coordination across entire fleet.",
    category: "Fleet Management",
    features: [
      "Multi-vehicle monitoring",
      "Teen driver coaching",
      "Parent notification system",
      "Fleet maintenance coordination",
      "Mobile app interface",
      "Family safety insights"
    ],
    image: fleetAppImage,
    inStock: true
  },
  {
    id: "astra-tesla-pro",
    name: "ASTRA-TESLA Pro Enhancement Suite",
    price: "399.00",
    monthlyPrice: "29.99",
    description: "Supercharger optimization with AI route planning for Tesla owners. Battery health prediction and performance optimization. Smart climate control with calendar/weather AI integration.",
    category: "Tesla Enhancement",
    features: [
      "Supercharger optimization",
      "AI route planning",
      "Battery health prediction",
      "Performance optimization",
      "Smart climate control",
      "Tesla-matching design"
    ],
    image: teslaProImage,
    inStock: true
  },
  {
    id: "astra-commercial-fleet",
    name: "ASTRA-COMMERCIAL Fleet Intelligence",
    price: "0.00",
    monthlyPrice: "24.99",
    description: "Enterprise-grade AI for small business fleets (5-50 vehicles). Driver behavior monitoring with performance scoring. Route optimization and maintenance cost reduction.",
    category: "Commercial Fleet",
    features: [
      "Enterprise-grade AI",
      "Driver behavior monitoring",
      "Performance scoring",
      "Route optimization",
      "Maintenance cost reduction",
      "3.5\" display included"
    ],
    image: commercialImage,
    inStock: true
  }
];

export const getProductById = (id: string): Product | undefined => {
  return products.find(product => product.id === id);
};

export const getProductsByCategory = (category: string): Product[] => {
  return products.filter(product => product.category === category);
};