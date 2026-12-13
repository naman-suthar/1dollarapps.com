import type { CSSProperties } from "react";

/** A real Pixelots sprite strip (16x20 px frames from the Pupppy app), played with CSS steps and drawn crisp. */
export function Sprite({ src, frames, scale = 3, fps = 8, style, className = "" }: { src: string; frames: number; scale?: number; fps?: number; style?: CSSProperties; className?: string }) {
  const w = 16 * scale;
  const h = 20 * scale;
  return (
    <div
      className={`pixel ${className}`}
      style={{
        width: w,
        height: h,
        backgroundImage: `url(${src})`,
        backgroundSize: `${w * frames}px ${h}px`,
        backgroundRepeat: "no-repeat",
        ["--end" as string]: `${-w * frames}px`,
        animation: frames > 1 ? `sprite ${frames / fps}s steps(${frames}) infinite` : undefined,
        ...style,
      }}
    />
  );
}
