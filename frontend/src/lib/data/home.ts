import {
  CircleCheck, Handshake, Percent, ShieldAlert, ShieldCheck, SlidersHorizontal,
} from "lucide-react";

export const hero = {
  badge: "Nepal's verified electronics marketplace",
  title: "Buy and sell used electronics across Nepal",
  text: "Find authenticated deals on smartphones, high-spec laptops, cameras, and gear from verified local buyers and sellers.",
};

export const trustPoints = [
  { icon: ShieldCheck, title: "Verified Users", text: "Phone & identity confirmed" },
  { icon: ShieldAlert, title: "Report & Block", text: "Instant fraud escalation" },
  { icon: Handshake, title: "Inspect First", text: "Safe physical public meetup" },
  { icon: Percent, title: "Zero Hidden Fees", text: "Direct buyer-seller trading" },
];

export const steps = [
  { title: "Find & Filter", text: "Search and filter by category, condition grade, and verified battery health.", icon: SlidersHorizontal, note: "Exact hardware specifications" },
  { title: "Request & Agree", text: "Send a purchase request and agree on a fair price with the seller.", icon: Handshake, note: "Direct negotiations" },
  { title: "Meet & Confirm", text: "Meet at an agreed public landmark, go through the hardware checklist, exchange payment safely, and leave feedback.", icon: CircleCheck, note: "Inspect before you pay" },
];

export const safetyTips = [
  { title: "Check verified badge & history", text: "Always check the seller's account age, badge status, and transaction history before meeting." },
  { title: "Read defect disclosures", text: "Ensure the listing notes battery health, screen replacements, or cosmetic scuffs." },
  { title: "Inspect in public daylight", text: "Test cameras, charging ports, WiFi, and IMEI/serial numbers in a cafe or landmark before payment." },
  { title: "Report suspicious listings", text: "Report fraudulent pricing or blacklisted devices so they can be reviewed quickly." },
];

// Items without an href belong to pages that are not part of this sprint.
export const footerColumns: { title: string; links: { label: string; href?: string }[] }[] = [
  {
    title: "Marketplace",
    links: [
      { label: "Browse All", href: "/#browse" },
      { label: "Categories", href: "/#categories" },
      { label: "Sell an Item", href: "/register" },
      { label: "How to Buy", href: "/#how-it-works" },
      { label: "Safety Tips", href: "/#safety" },
    ],
  },
  {
    title: "Support & Community",
    links: [{ label: "Safety Guidelines", href: "/#safety" }, { label: "How it Works", href: "/#how-it-works" }, { label: "Price Estimator" }, { label: "Community Rules" }, { label: "Contact Support" }],
  },
  {
    title: "Legal & Trust",
    links: [{ label: "Terms of Service" }, { label: "Privacy Policy" }, { label: "Prohibited Electronics" }, { label: "Meetup Safety", href: "/#safety" }],
  },
];
