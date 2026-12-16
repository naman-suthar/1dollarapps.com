import { AnimatePresence, motion } from "motion/react";
import { Mic, Search, Signal, Wifi } from "lucide-react";
import { apps } from "@/data/apps";
import { cn } from "@/lib/utils";
import { Sprite } from "./sprite";

/** Which hero-app effects are switched on: each one is an illustration of what that app does to a phone. */
export type Layers = { island?: boolean; wallpaper?: boolean; dock?: boolean; pet?: boolean; ring?: boolean };
/** The app that was just added: its part of the screen gets a spotlight and a label. */
export type Focus = { layer: keyof Layers; name: string; icon: string; color: string };

/** Material You-style "cookie" shape (n soft lobes), as an SVG path in a 100x100 box. */
function cookie(n: number, depth = 0.12) {
  let d = "";
  for (let i = 0; i <= 360; i += 2) {
    const a = (i * Math.PI) / 180;
    const r = 46 * (1 - depth / 2 + (depth / 2) * Math.cos(n * a));
    d += `${i ? "L" : "M"}${(50 + r * Math.cos(a)).toFixed(2)} ${(50 + r * Math.sin(a)).toFixed(2)}`;
  }
  return d + "Z";
}

function Wallpaper({ on }: { on?: boolean }) {
  return (
    <div className="absolute inset-0">
      <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_0%,#2a2c33_0%,#141519_60%,#0d0e11_100%)]" />
      <AnimatePresence>
        {on && (
          <motion.div key="my" className="absolute inset-0 overflow-hidden bg-[#E9E2FF]" initial={{ opacity: 0, scale: 1.08 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>
            {[
              { n: 9, c: "#B9A4FF", s: 78, x: -18, y: 6, d: 38 },
              { n: 4, c: "#FFB59A", s: 54, x: 52, y: 30, d: 30 },
              { n: 12, c: "#8E74F0", s: 64, x: 30, y: 62, d: 46 },
              { n: 6, c: "#FFD9C9", s: 40, x: -6, y: 70, d: 26 },
            ].map((b, i) => (
              <motion.svg key={i} viewBox="0 0 100 100" className="absolute" style={{ width: `${b.s}%`, left: `${b.x}%`, top: `${b.y}%`, animation: `spin-slow ${b.d}s linear infinite ${i % 2 ? "reverse" : ""}` }}
                initial={{ scale: 0.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.15 * i, type: "spring", stiffness: 120, damping: 14 }}>
                <path d={cookie(b.n, b.n > 8 ? 0.1 : 0.18)} fill={b.c} />
              </motion.svg>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Island({ on }: { on?: boolean }) {
  return (
    <motion.div
      className="absolute left-1/2 top-[10px] z-30 flex -translate-x-1/2 items-center overflow-hidden bg-black"
      animate={on ? { width: 206, height: 38, borderRadius: 20 } : { width: 13, height: 13, borderRadius: 13 }}
      transition={{ type: "spring", stiffness: 260, damping: 24 }}
    >
      <AnimatePresence>
        {on && (
          <motion.div className="flex w-full items-center gap-2 px-2" initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { delay: 0.2 } }} exit={{ opacity: 0, transition: { duration: 0.1 } }}>
            <div className="size-[26px] shrink-0 rounded-[8px] bg-[conic-gradient(from_200deg,#ff8b58,#ff4fa3,#8e74f0,#ff8b58)]" />
            <div className="min-w-0 flex-1 leading-tight">
              <div className="truncate text-[9.5px] font-bold text-white">Now playing</div>
              <div className="truncate text-[8.5px] text-white/55">Late night drive</div>
            </div>
            <div className="mr-1 flex h-4 items-center gap-[2px]">
              {[0, 1, 2, 3, 4].map((i) => (
                <span key={i} className="h-full w-[2.5px] origin-center rounded-full bg-[#FF8B58]" style={{ animation: `wave ${0.7 + i * 0.13}s ease-in-out ${i * 0.08}s infinite` }} />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function Ring({ on }: { on?: boolean }) {
  return (
    <AnimatePresence>
      {on && (
        <motion.div className="absolute left-1/2 top-[3px] z-20 size-[27px] -translate-x-1/2" initial={{ opacity: 0, scale: 0.4 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.4 }} transition={{ type: "spring", stiffness: 200, damping: 16 }}>
          <div
            className="size-full rounded-full"
            style={{
              background: "conic-gradient(from 0deg, #ff2d55, #ff9f0a, #ffd60a, #ff2d55 70%, transparent 71%)",
              WebkitMask: "radial-gradient(circle, transparent 54%, #000 57%, #000 74%, transparent 77%)",
              mask: "radial-gradient(circle, transparent 54%, #000 57%, #000 74%, transparent 77%)",
              animation: "ring-spin 3.5s linear infinite",
              filter: "drop-shadow(0 0 6px #ff2d55) drop-shadow(0 0 12px rgba(255,45,85,.6))",
            }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Dock({ on }: { on?: boolean }) {
  const icons = apps.slice(0, 5);
  return (
    <AnimatePresence>
      {on && (
        <motion.div className="absolute inset-x-3 bottom-[46px] z-20 flex items-center gap-2 rounded-[22px] border border-white/15 bg-white/12 p-2 backdrop-blur-xl" initial={{ y: 90, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 90, opacity: 0 }} transition={{ type: "spring", stiffness: 180, damping: 20 }}>
          {icons.map((a, i) => (
            <motion.img key={a.slug} src={a.icon} alt="" className="size-[34px] rounded-[10px]" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.15 + i * 0.06 }} />
          ))}
          <div className="mx-0.5 h-7 w-px bg-white/25" />
          <img src={apps[7]?.icon} alt="" className="size-[30px] rounded-[9px] opacity-80" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Pet({ on }: { on?: boolean }) {
  return (
    <AnimatePresence>
      {on && (
        <motion.div className="absolute inset-x-0 bottom-[106px] z-20 h-[60px]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="absolute bottom-0 left-0 w-full" style={{ animation: "walk-across 14s linear infinite" }}>
            <Sprite src="/sprites/cat-walk.png" frames={4} scale={3} fps={7} />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* Where each effect sits on the 282 x 611 screen, and where its label goes. */
const SPOT: Record<keyof Layers, { l: number; t: number; w: number; h: number; r: number; label: "below" | "above" | "center" }> = {
  island: { l: 32, t: 4, w: 218, h: 50, r: 25, label: "below" },
  ring: { l: 119, t: 0, w: 44, h: 40, r: 20, label: "below" },
  pet: { l: 6, t: 440, w: 270, h: 70, r: 18, label: "above" },
  dock: { l: 7, t: 510, w: 268, h: 60, r: 26, label: "above" },
  wallpaper: { l: 0, t: 0, w: 282, h: 611, r: 40, label: "center" },
};

function Spotlight({ focus }: { focus: Focus }) {
  const s = SPOT[focus.layer];
  const whole = s.label === "center";
  const tag = (
    <motion.div initial={{ opacity: 0, y: s.label === "above" ? 6 : -6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.4 }}
      className="flex items-center gap-1.5 whitespace-nowrap rounded-full bg-white py-1 pr-2.5 pl-1 text-[10px] font-bold text-[#0D0E11] shadow-lg">
      <img src={focus.icon} alt="" className="size-4 rounded-[28%]" />
      <span style={{ color: focus.color }}>New</span> {focus.name}
    </motion.div>
  );
  return (
    <motion.div key={focus.layer} className="pointer-events-none absolute inset-0 z-40" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
      {/* dims everything except the new part */}
      {!whole && (
        <motion.svg className="absolute inset-0" width={282} height={611} viewBox="0 0 282 611"
          initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 0.8] }} transition={{ duration: 2, times: [0, 0.25, 1] }}>
          <path fillRule="evenodd" fill="rgba(0,0,0,.55)"
            d={`M0 0H282V611H0Z M${s.l + s.r} ${s.t}H${s.l + s.w - s.r}A${s.r} ${s.r} 0 0 1 ${s.l + s.w} ${s.t + s.r}V${s.t + s.h - s.r}A${s.r} ${s.r} 0 0 1 ${s.l + s.w - s.r} ${s.t + s.h}H${s.l + s.r}A${s.r} ${s.r} 0 0 1 ${s.l} ${s.t + s.h - s.r}V${s.t + s.r}A${s.r} ${s.r} 0 0 1 ${s.l + s.r} ${s.t}Z`} />
        </motion.svg>
      )}
      <motion.div className="absolute" style={{ left: s.l, top: s.t, width: s.w, height: s.h, borderRadius: s.r, boxShadow: `inset 0 0 0 ${whole ? 3 : 2}px ${focus.color}` }}
        initial={{ scale: 1.15, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 220, damping: 18 }} />
      <div className="absolute flex justify-center" style={{ left: 0, width: 282, top: s.label === "below" ? s.t + s.h + 8 : s.label === "above" ? s.t - 30 : 280 }}>{tag}</div>
    </motion.div>
  );
}

export function Phone({ layers = {}, focus, className, home = true }: { layers?: Layers; focus?: Focus; className?: string; home?: boolean }) {
  const now = new Date();
  const time = now.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
  const date = now.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });
  const grid = apps.slice(5, 21);
  const dark = !layers.wallpaper;
  return (
    <div className={cn("relative w-[300px] rounded-[48px] bg-[#0a0a0b] p-[9px] shadow-[0_0_0_1.5px_#2c2e34,0_40px_120px_-20px_rgba(0,0,0,.8),inset_0_0_0_1px_#000]", className)}>
      {/* side buttons */}
      <div className="absolute -right-[3px] top-[120px] h-14 w-[3px] rounded-r bg-[#2c2e34]" />
      <div className="absolute -right-[3px] top-[190px] h-24 w-[3px] rounded-r bg-[#2c2e34]" />
      <div className="relative aspect-[9/19.5] overflow-hidden rounded-[40px]">
        <Wallpaper on={layers.wallpaper} />
        {/* status bar */}
        <div className={cn("absolute inset-x-0 top-0 z-10 flex h-9 items-center justify-between px-6 text-[11px] font-semibold", dark ? "text-white" : "text-[#1b1530]")}>
          <span>{time}</span>
          <span className="flex items-center gap-1"><Signal className="size-3" /><Wifi className="size-3" /><span className="ml-0.5 inline-block h-[9px] w-[18px] rounded-[3px] border border-current p-[1px]"><span className="block h-full w-3/4 rounded-[1px] bg-current" /></span></span>
        </div>
        <Island on={layers.island} />
        <Ring on={layers.ring} />
        {home && (
          <div className={cn("absolute inset-0 z-10 px-5 pt-14", dark ? "text-white" : "text-[#1b1530]")}>
            <div className="text-[56px] leading-[.9] font-bold tracking-[-0.04em]">{time.replace(":", "\n").split("\n").map((t, i) => <div key={i}>{t}</div>)}</div>
            <div className="mt-2 text-[12px] font-semibold opacity-75">{date}</div>
            <div className="mt-6 grid grid-cols-4 gap-x-3 gap-y-3.5">
              {grid.map((a) => (
                <div key={a.slug} className="flex flex-col items-center gap-1">
                  <img src={a.icon} alt="" className="size-[46px] rounded-[14px] shadow-md" />
                  <span className="w-full truncate text-center text-[8.5px] font-medium opacity-85">{a.name.split(" ")[0]}</span>
                </div>
              ))}
            </div>
          </div>
        )}
        <Pet on={layers.pet} />
        <Dock on={layers.dock} />
        {/* search pill + gesture bar */}
        <AnimatePresence>
          {!layers.dock && (
            <motion.div className={cn("absolute inset-x-4 bottom-[46px] z-10 flex h-10 items-center gap-2 rounded-full px-4 text-[11px]", dark ? "bg-white/10 text-white/70" : "bg-white/70 text-[#1b1530]/70")} exit={{ opacity: 0, y: 10 }}>
              <Search className="size-3.5" /> <span className="flex-1">Search</span> <Mic className="size-3.5" />
            </motion.div>
          )}
        </AnimatePresence>
        <div className={cn("absolute bottom-3 left-1/2 z-30 h-[4px] w-24 -translate-x-1/2 rounded-full", dark ? "bg-white/70" : "bg-[#1b1530]/60")} />
        <AnimatePresence>{focus && <Spotlight key={focus.layer} focus={focus} />}</AnimatePresence>
      </div>
    </div>
  );
}
