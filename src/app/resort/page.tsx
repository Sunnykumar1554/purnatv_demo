import type { Metadata } from "next";
import SmoothScroll from "@/components/motion/SmoothScroll";
import { VisitProvider } from "@/components/ui/VisitDialog";
import ResortPage from "@/designs/resort/ResortPage";

export const metadata: Metadata = { title: "Design 4 · Resort" };

export default function Page() {
  return (
    <VisitProvider>
      <SmoothScroll />
      <ResortPage />
    </VisitProvider>
  );
}
