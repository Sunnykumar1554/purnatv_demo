"use client";
import { useId } from "react";
import { glyphs, type GlyphName } from "./icons";

const tones = {
  sky: { front: ["#cce6f6", "#7db2d5"], back: ["#7db2d5", "#275981"], stroke: "#275981" },
  brass: { front: ["#f1dcae", "#c7a25b"], back: ["#c7a25b", "#7f5c24"], stroke: "#7f5c24" },
  light: { front: ["#ffffff", "#e5f1f8"], back: ["#d6d1c3", "#a9b4bd"], stroke: "#525960" },
};

/**
 * Shared 3D icon (22:74): seven stacked copies of the glyph at translateZ −2.2 px steps,
 * darker toward the back, a gradient-stroked front face and a blurred ground shadow.
 * Rests at rotateX 22° / rotateY −26°, turns to 8° / 18° on hover (300 ms).
 */
export default function Icon3D({ glyph = "mountain", tone = "sky", size = 72, active = false }: { glyph?: GlyphName; tone?: keyof typeof tones; size?: number; active?: boolean }) {
  const id = useId().replace(/:/g, "");
  const t = tones[tone];
  const layers = 7;
  return (
    <span className="group/icon relative inline-block [perspective:500px]" style={{ width: size, height: size }} aria-hidden>
      <span
        className="absolute left-1/2 bottom-[-8%] h-[14%] w-[70%] -translate-x-1/2 rounded-[50%] bg-[rgba(17,45,72,.35)] blur-[6px] transition-transform duration-300 group-hover/icon:scale-x-90"
      />
      <span
        className={`absolute inset-0 transition-transform duration-300 ease-[cubic-bezier(.2,.7,.2,1)] [transform-style:preserve-3d] ${active ? "[transform:rotateX(8deg)_rotateY(18deg)]" : "[transform:rotateX(22deg)_rotateY(-26deg)] group-hover/icon:[transform:rotateX(8deg)_rotateY(18deg)]"}`}
      >
        {Array.from({ length: layers }, (_, i) => {
          const depth = layers - 1 - i; // 6 … 0 (0 = front)
          const isFront = depth === 0;
          const shade = depth / (layers - 1);
          return (
            <svg
              key={i}
              viewBox="0 0 32 32"
              className="absolute inset-0 h-full w-full"
              style={{ transform: `translateZ(${-depth * 2.2}px)`, filter: isFront ? undefined : `brightness(${1 - shade * 0.45})` }}
            >
              <defs>
                <linearGradient id={`f${id}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor={t.front[0]} />
                  <stop offset="1" stopColor={t.front[1]} />
                </linearGradient>
                <linearGradient id={`s${id}`} x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#fff" stopOpacity=".9" />
                  <stop offset="1" stopColor={t.stroke} />
                </linearGradient>
              </defs>
              <path
                d={glyphs[glyph]}
                fill={glyph === "river" || glyph === "home" || glyph === "sun" ? "none" : isFront ? `url(#f${id})` : t.back[1]}
                stroke={isFront ? `url(#s${id})` : t.back[0]}
                strokeWidth={glyph === "river" || glyph === "home" || glyph === "sun" ? 2.4 : 1.2}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          );
        })}
      </span>
    </span>
  );
}
