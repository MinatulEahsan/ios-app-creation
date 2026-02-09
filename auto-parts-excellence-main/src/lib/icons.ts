import { ShoppingCart, Package, Wrench, ShieldCheck, Headphones, Truck, LucideIcon } from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  ShoppingCart,
  Package,
  Wrench,
  ShieldCheck,
  Headphones,
  Truck,
};

export const getIcon = (name: string): LucideIcon => {
  return iconMap[name] || Package;
};
