import { SignalChat } from "@/components/interactive/SignalChat";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";

export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-[var(--radius-tight)] focus:bg-[color:var(--color-solar-gold)] focus:text-[color:var(--color-foundation)] focus:font-mono focus:text-xs focus:uppercase focus:tracking-[0.14em]"
      >
        Skip to content
      </a>
      <Nav />
      <main id="content">{children}</main>
      <Footer />
      <SignalChat />
    </>
  );
}
