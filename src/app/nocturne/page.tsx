import type { Metadata } from "next";
import SmoothScroll from "@/components/motion/SmoothScroll";
import { VisitProvider } from "@/components/ui/VisitDialog";
import NocturnePage from "@/designs/nocturne/NocturnePage";

export const metadata: Metadata = { title: "Design 3 · Nocturne", other: { "theme-color": "#0b1e31" } };

export default function Page() {
  return (
    <VisitProvider tone="dark">
      <SmoothScroll />
      <NocturnePage />
    </VisitProvider>
  );
}
