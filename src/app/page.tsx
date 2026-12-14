import { designs } from "@/lib/content";
import HubCard from "./HubCard";

export default function Hub() {
  return (
    <main className="min-h-screen bg-cream px-5 py-12 tablet:px-10 desktop:px-20 desktop:py-20">
      <div className="mx-auto max-w-[1440px]">
        <p className="eyebrow text-sky-deep">Sukham Wellness Village · Dehradun</p>
        <h1 className="mt-4 text-[44px] tablet:text-[64px] desktop:text-[80px] font-bold leading-[0.95] tracking-[-0.03em]">Purnatv — design directions</h1>
        <p className="mt-5 max-w-[640px] text-[17px] leading-[1.6] text-graphite">
          Five directions for the villa website, built as live pages. Open one, or preview it on a desktop, tablet or phone. All images are AI-generated artist’s impressions.
        </p>
        <div className="mt-12 grid gap-6 tablet:grid-cols-2 desktop:grid-cols-3">
          {designs.map((d) => (
            <HubCard
              key={d.slug}
              href={`/${d.slug}`}
              n={`0${d.n}`}
              name={d.name}
              idea={d.idea}
              refs={d.refs}
              poster={d.poster}
              verified={d.verified}
              devices={{ slug: d.slug }}
              figmaNode={d.figma.desktop}
            />
          ))}
          <HubCard
            href="/components"
            n="Kit"
            name="Components"
            idea="Every kit with live states: hover, open, active and depth."
            refs="Shared · Core · D1–D5 kits"
            poster="/img/clay-icons.png"
            figmaNode="22-74"
          />
        </div>
      </div>
    </main>
  );
}
