import AuthAside from "@/components/auth/AuthAside";
import SiteHeader from "@/components/ui/SiteHeader";
import AuthTabs from "@/components/auth/AuthTabs";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col bg-surface">
      <SiteHeader />
      <div className="grid flex-1 lg:grid-cols-[5fr_7fr]">
        <AuthAside />
        <main className="flex items-start justify-center px-4 py-8 sm:py-14">
          <div className="w-full max-w-md">
            <AuthTabs />
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
