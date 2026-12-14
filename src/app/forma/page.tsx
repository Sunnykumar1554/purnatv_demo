import type { Metadata } from "next";
import SmoothScroll from "@/components/motion/SmoothScroll";
import { VisitProvider } from "@/components/ui/VisitDialog";
import FormaHeader from "@/designs/forma/FormaHeader";
import FormaHero from "@/designs/forma/FormaHero";
import { Statement, TwoViews, Residences, Sukham, Location, Visit, Footer } from "@/designs/forma/FormaSections";

export const metadata: Metadata = { title: "Design 1 · Forma" };

export default function FormaPage() {
  return (
    <VisitProvider>
      <SmoothScroll />
      <FormaHeader />
      <main className="bg-cream">
        <FormaHero />
        {/* Everything after the hero sits on a raised layer, so it slides over the pinned hero */}
        <div className="relative z-10">
          <Statement />
          <TwoViews />
          <Residences />
          <Sukham />
          <Location />
          <Visit />
          <Footer />
        </div>
      </main>
    </VisitProvider>
  );
}
