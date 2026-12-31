import {
  Camera, Gamepad2, Headphones, Keyboard, Laptop, MonitorSmartphone, Smartphone, Tablet, Watch,
} from "lucide-react";

export const categories = [
  { name: "Phones", icon: Smartphone, count: "1,240" },
  { name: "Laptops", icon: Laptop, count: "890" },
  { name: "Tablets", icon: Tablet, count: "410" },
  { name: "Cameras", icon: Camera, count: "325" },
  { name: "Gaming", icon: Gamepad2, count: "260" },
  { name: "Audio", icon: Headphones, count: "780" },
  { name: "Watches", icon: Watch, count: "540" },
  { name: "Accessories", icon: Keyboard, count: "950" },
  { name: "Other", icon: MonitorSmartphone, count: "310" },
] as const;

export type Category = (typeof categories)[number]["name"];
