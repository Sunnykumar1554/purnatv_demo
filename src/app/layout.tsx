import type { Metadata, Viewport } from "next";
import { Cinzel, Josefin_Sans } from "next/font/google";
import "./globals.css";

const cinzel = Cinzel({ subsets: ["latin"], weight: ["700"], variable: "--font-cinzel", display: "swap" });
const josefin = Josefin_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-josefin",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "Purnatv — design directions", template: "%s · Purnatv" },
  description:
    "Private luxury villas on the Shivalik slopes of Dehradun, with lifetime premium membership of Sukham Health Care & Wellness Center. Design prototypes.",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#f8f4ec" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" suppressHydrationWarning className={`${cinzel.variable} ${josefin.variable}`}>
      <head>
        {/* Mark motion-capable clients before paint so reveal targets start hidden (no flash). */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('js-motion')}",
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
