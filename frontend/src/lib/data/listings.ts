import type { Category } from "./categories";

// Dummy listings. Replace with an API call when the backend is ready.
export type Listing = {
  id: number;
  title: string;
  brand: string;
  type: string;
  category: Category;
  price: number;
  condition: "Like New" | "Good" | "Fair";
  conditionNote?: string;
  pricing: "Negotiable" | "Fixed";
  postedAgo: string;
  image: string;
  detail?: string; // set on hero items
};

export const featuredListings: Listing[] = [
  { id: 1, title: "iPhone 15 Pro 128GB", brand: "Apple", type: "iPhone", category: "Phones", price: 118000, condition: "Like New", pricing: "Fixed", postedAgo: "1 day ago", image: "/products/iphone.jpg", detail: "Verified" },
  { id: 2, title: 'MacBook Pro M2 14"', brand: "Apple", type: "MacBook", category: "Laptops", price: 175000, condition: "Like New", pricing: "Negotiable", postedAgo: "1 day ago", image: "/products/macbook.jpg", detail: "16GB / 512GB" },
  { id: 3, title: "Sony Alpha A7 III", brand: "Sony", type: "Mirrorless", category: "Cameras", price: 135000, condition: "Good", pricing: "Negotiable", postedAgo: "2 days ago", image: "/products/sony-camera.jpg", detail: "Shutter: 8.4k" },
];

export const recentListings: Listing[] = [
  { id: 4, title: "Apple iPhone 14 Pro 128GB Deep Purple", brand: "Apple", type: "iPhone", category: "Phones", price: 105000, condition: "Like New", pricing: "Negotiable", postedAgo: "1 hour ago", image: "/products/iphone.jpg" },
  { id: 5, title: "Dell XPS 15 9520 i7 12th Gen", brand: "Dell", type: "XPS", category: "Laptops", price: 132000, condition: "Good", pricing: "Fixed", postedAgo: "3 hours ago", image: "/products/laptop.jpg" },
  { id: 6, title: "Sony WH-1000XM5 Noise Cancelling", brand: "Sony", type: "Audio", category: "Audio", price: 38000, condition: "Like New", pricing: "Negotiable", postedAgo: "4 hours ago", image: "/products/headphones.jpg" },
  { id: 7, title: "Canon EOS 80D with 18-135mm", brand: "Canon", type: "DSLR", category: "Cameras", price: 68000, condition: "Good", pricing: "Fixed", postedAgo: "5 hours ago", image: "/products/canon-camera.jpg" },
  { id: 8, title: "PlayStation 5 Disc Edition + 2 Controllers", brand: "Sony", type: "PlayStation", category: "Gaming", price: 74000, condition: "Like New", pricing: "Negotiable", postedAgo: "6 hours ago", image: "/products/ps5.jpg" },
  { id: 9, title: "Apple iPad Air 5th Gen (M1, 64GB)", brand: "Apple", type: "iPad", category: "Tablets", price: 65000, condition: "Like New", pricing: "Fixed", postedAgo: "7 hours ago", image: "/products/ipad.jpg" },
  { id: 10, title: "Samsung Galaxy S23 Ultra 256GB", brand: "Samsung", type: "Galaxy", category: "Phones", price: 92000, condition: "Fair", conditionNote: "Bezel scratch", pricing: "Negotiable", postedAgo: "9 hours ago", image: "/products/galaxy.jpg" },
  { id: 11, title: "Lenovo Legion 5 Ryzen 7 / RTX 3060", brand: "Lenovo", type: "Gaming", category: "Laptops", price: 98000, condition: "Good", pricing: "Negotiable", postedAgo: "11 hours ago", image: "/products/gaming-laptop.jpg" },
];

const moreListings: Listing[] = [
  { id: 12, title: "Apple Watch Series 8 45mm GPS", brand: "Apple", type: "Watch", category: "Watches", price: 34000, condition: "Good", pricing: "Negotiable", postedAgo: "12 hours ago", image: "/products/watch.jpg" },
  { id: 13, title: "Asus ROG Zephyrus G14 Ryzen 9", brand: "Asus", type: "ROG", category: "Laptops", price: 145000, condition: "Like New", pricing: "Negotiable", postedAgo: "14 hours ago", image: "/products/gaming-laptop.jpg" },
  { id: 14, title: "DJI Mini 2 Fly More Combo Drone", brand: "DJI", type: "Drones", category: "Other", price: 52000, condition: "Good", pricing: "Fixed", postedAgo: "16 hours ago", image: "/products/drone.jpg" },
  { id: 15, title: "Keychron K2 V2 Mechanical Keyboard", brand: "Keychron", type: "Peripherals", category: "Accessories", price: 9500, condition: "Like New", pricing: "Fixed", postedAgo: "18 hours ago", image: "/products/keyboard.jpg" },
  { id: 16, title: "Canon EOS 200D Body", brand: "Canon", type: "DSLR", category: "Cameras", price: 45000, condition: "Good", pricing: "Negotiable", postedAgo: "1 day ago", image: "/products/canon-camera.jpg" },
  { id: 17, title: "iPad Pro 11 with Pencil", brand: "Apple", type: "iPad", category: "Tablets", price: 88000, condition: "Like New", pricing: "Fixed", postedAgo: "1 day ago", image: "/products/ipad.jpg" },
  { id: 18, title: "DJI Phantom 4 Drone", brand: "DJI", type: "Drones", category: "Other", price: 78000, condition: "Good", pricing: "Negotiable", postedAgo: "1 day ago", image: "/products/drone.jpg" },
  { id: 19, title: "Apple Watch SE 44mm", brand: "Apple", type: "Watch", category: "Watches", price: 24000, condition: "Good", pricing: "Fixed", postedAgo: "2 days ago", image: "/products/watch.jpg" },
];

export const allListings = [...recentListings, ...moreListings, ...featuredListings];

export const popularSearches = ["iPhone 14 Pro", "MacBook Pro", "Sony Alpha", "PlayStation 5", "iPad Air"];

export const formatPrice = (price: number) => `Rs. ${price.toLocaleString("en-IN")}`;
