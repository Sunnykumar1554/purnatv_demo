import { Suspense } from "react";
import { notFound } from "next/navigation";
import { designs, type DesignSlug } from "@/lib/content";
import DevicePreview from "./DevicePreview";

export function generateStaticParams() {
  return designs.map((d) => ({ slug: d.slug }));
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!designs.some((d) => d.slug === slug)) notFound();
  return (
    <Suspense>
      <DevicePreview slug={slug as DesignSlug} />
    </Suspense>
  );
}
