import type { Metadata } from "next";
import SmoothScroll from "@/components/motion/SmoothScroll";
import { VisitProvider } from "@/components/ui/VisitDialog";
import WalkthroughPage from "@/designs/walkthrough/WalkthroughPage";

export const metadata: Metadata = { title: "Design 2 · Walkthrough" };

export default function Page() {
  return (
    <VisitProvider tone="dark">
      <SmoothScroll />
      <WalkthroughPage />
    </VisitProvider>
  );
}
