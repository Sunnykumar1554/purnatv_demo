import type { Metadata } from "next";
import SmoothScroll from "@/components/motion/SmoothScroll";
import { VisitProvider } from "@/components/ui/VisitDialog";
import MonolithPage from "@/designs/monolith/MonolithPage";

export const metadata: Metadata = { title: "Design 5 · Monolith" };

export default function Page() {
  return (
    <VisitProvider>
      <SmoothScroll />
      <MonolithPage />
    </VisitProvider>
  );
}
