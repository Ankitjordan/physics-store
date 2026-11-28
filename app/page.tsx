import { HeroSection } from "@/components/hero/HeroSection";

// Home landing page is a Next.js Server Component
export default function Home() {
  return (
    <main className="w-full flex-1 flex flex-col">
      <HeroSection />
    </main>
  );
}
