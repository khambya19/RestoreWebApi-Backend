import CategoryGrid from "@/components/home/CategoryGrid";
import Hero from "@/components/home/Hero";
import SiteHeader from "@/components/ui/SiteHeader";
import HowItWorks from "@/components/home/HowItWorks";
import MarketplaceProvider from "@/components/home/MarketplaceProvider";
import RecentListings from "@/components/home/RecentListings";
import SafetySection from "@/components/home/SafetySection";
import SellBanner from "@/components/home/SellBanner";
import SiteFooter from "@/components/home/SiteFooter";

export default function Home() {
  return (
    <MarketplaceProvider>
      <SiteHeader />
      <main className="mx-auto max-w-7xl space-y-12 px-4 py-6 sm:px-6 sm:py-10 lg:px-8">
        <Hero />
        <CategoryGrid />
        <RecentListings />
        <HowItWorks />
        <SafetySection />
        <SellBanner />
      </main>
      <SiteFooter />
    </MarketplaceProvider>
  );
}
