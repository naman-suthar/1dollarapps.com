import { useEffect, useMemo, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { motion, useMotionValue, useMotionValueEvent, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { apps, heroes, DEV_PAGE, type App } from "@/data/apps";
import { privacyUrl } from "@/data/privacy";
import { cn } from "@/lib/utils";
import { StickerFlood } from "@/components/ui/sticker-flood";
import { Phone, type Layers } from "./phone";
import { PlayBadge, PlayButton, Wordmark } from "./brand";
import { Sprite } from "./sprite";

const EASE = [0.22, 1, 0.36, 1] as const;

/* ------------------------------------------------------------------ holiday sale strip (hides itself after the sale) */
const SALE_ENDS = new Date(2027, 0, 8); // the morning after 7 January 2027, local time
function SaleBanner() {
  if (Date.now() >= SALE_ENDS.getTime()) return null;
  return (
    <a href={DEV_PAGE} target="_blank" rel="noreferrer" className="holiday-strip flex items-center justify-center gap-x-3 gap-y-1 px-4 pt-2.5 text-center text-[13px] font-bold sm:text-sm">
      <span className="pixel text-[15px] font-bold sm:text-[17px]">Happy Holiday Sale</span>
      <span className="text-[#FFC94A]"><span className="sm:hidden">50–80% off · ends 7 Jan</span><span className="hidden sm:inline">50–80% off every paid app &amp; in-app purchase</span></span>
      <span className="hidden rounded-[3px] bg-[#D62839] px-2 py-0.5 text-[12px] text-[#FFF4E0] shadow-[2px_2px_0_#8C1626] sm:inline">Ends 7 Jan</span>
      <span aria-hidden className="hidden sm:inline">→</span>
    </a>
  );
}

/* ------------------------------------------------------------------ nav: liquid glass pill that tightens on scroll */
export function Nav() {
  const { scrollY } = useScroll();
  const [solid, setSolid] = useState(false);
  useMotionValueEvent(scrollY, "change", (v) => setSolid(v > 40));
  return (
    <motion.header className="fixed inset-x-0 top-0 z-50" initial={{ y: -80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.8, ease: EASE, delay: 0.2 }}>
      <SaleBanner />
      <div className={cn("flex justify-center border-b px-6 transition-colors duration-500", solid ? "border-line bg-graphite" : "border-transparent bg-transparent")}>
      <nav className="flex w-full max-w-6xl items-center justify-between py-3.5">
        <a href="#top" className="flex items-center">
          <Wordmark className="text-[21px]" />
        </a>
        <div className="hidden items-center gap-7 text-sm font-medium text-soft md:flex">
          <a href="#story" className="transition hover:text-ink">Story</a>
          <a href="#apps" className="transition hover:text-ink">Apps</a>
          <a href="#why" className="transition hover:text-ink">Why a dollar</a>
          <a href="#maker" className="transition hover:text-ink">Maker</a>
        </div>
        <a href={DEV_PAGE} target="_blank" rel="noreferrer" className="rounded-full bg-ink px-4 py-2 text-sm font-bold text-graphite transition hover:bg-accent-hi">All apps on Play</a>
      </nav>
      </div>
    </motion.header>
  );
}

/* ------------------------------------------------------------------ split text: letters rise out of a blur */
function SplitText({ text, className = "", delay = 0 }: { text: string; className?: string; delay?: number }) {
  let n = 0;
  return (
    <span className={cn("inline-block", className)} aria-label={text}>
      {text.split(" ").map((word, w, all) => (
        <span key={w} aria-hidden className="inline-block whitespace-nowrap">
          {[...word].map((ch) => (
            <motion.span
              key={n}
              className="inline-block"
              initial={{ opacity: 0, y: "0.45em", filter: "blur(12px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.9, ease: EASE, delay: delay + n++ * 0.035 }}
            >
              {ch}
            </motion.span>
          ))}
          {w < all.length - 1 && <span className="inline-block">&nbsp;</span>}
        </span>
      ))}
    </span>
  );
}

/* ------------------------------------------------------------------ hero: spotlight grid, drifting icons, phone that lays flat */
export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.3);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const sy = useSpring(my, { stiffness: 60, damping: 20 });
  const onMove = (e: MouseEvent) => {
    const r = ref.current!.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width);
    my.set((e.clientY - r.top) / r.height);
  };
  // the phone starts tilted back and lays flat as you scroll into it (container-scroll)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const rotateX = useTransform(scrollYProgress, [0, 0.45], [32, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.45], [0.86, 1.04]);
  const y = useTransform(scrollYProgress, [0, 0.45], [0, -40]);
  const orbit = useMemo(() => apps.slice(5).map((a, i) => {
    const t = i / (apps.length - 5);
    return { a, left: i % 2 ? 2 + ((i * 37) % 13) : 85 + ((i * 37) % 11), top: 12 + ((i * 53) % 70), size: 40 + ((i * 17) % 34), depth: 0.3 + ((i * 29) % 70) / 100, delay: t * 4 };
  }), []);
  const px = useTransform(sx, [0, 1], [18, -18]);
  const py = useTransform(sy, [0, 1], [14, -14]);

  return (
    <section id="top" ref={ref} onMouseMove={onMove} className="relative min-h-[200vh] overflow-clip">
      <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(255,255,255,.07)_1px,transparent_1.2px)] [background-size:26px_26px] [mask-image:radial-gradient(ellipse_80%_60%_at_50%_30%,#000_30%,transparent_80%)]" />
      {/* every other app drifts in the background, at its own depth */}
      <motion.div className="pointer-events-none absolute inset-x-0 top-0 h-screen" style={{ x: px, y: py }}>
        {orbit.map(({ a, left, top, size, depth, delay }) => (
          <motion.img key={a.slug} src={a.icon} alt="" className={cn("absolute rounded-[26%] shadow-2xl", depth < 0.65 && "hidden md:block")}
            style={{ left: `${left}%`, top: `${top}%`, width: size, filter: `blur(${(1 - depth) * 3.5}px)`, animation: `float ${5 + depth * 4}s ease-in-out ${delay}s infinite` }}
            initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 0.12 + depth * 0.35 }} transition={{ delay: 0.8 + delay * 0.2, type: "spring", stiffness: 90, damping: 14 }} />
        ))}
      </motion.div>
      <div className="relative z-10 flex flex-col items-center px-5 pt-36 text-center md:pt-44">
        <motion.div className="mb-6 text-sm font-semibold text-soft" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.8, ease: EASE }}>
          Made for Android · <span className="text-ink">{apps.length} apps</span> on Google Play
        </motion.div>
        <h1 className="text-[clamp(3rem,9vw,8.5rem)] leading-[0.92] font-bold tracking-[-0.045em]">
          <SplitText text="Make your Android" delay={0.25} />
          <br />
          <span className="text-accent"><SplitText text="yours." delay={0.9} /></span>
        </h1>
        <motion.p className="mt-7 max-w-xl text-lg leading-relaxed text-soft md:text-xl" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.3, duration: 0.9, ease: EASE }}>
          Small, carefully made apps that change how your phone looks and works. Islands, live wallpapers, docks, launchers, even a pixel pet. Made by one person.
        </motion.p>
        <motion.div className="mt-9 flex flex-wrap items-center justify-center gap-3" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.5, duration: 0.9, ease: EASE }}>
          <a href="#story" className="rounded-full bg-accent px-6 py-3.5 text-sm font-bold text-accent-ink transition hover:bg-accent-hi">See what they do</a>
          <PlayButton href={DEV_PAGE} />
        </motion.div>
      </div>
      <div className="sticky top-[12vh] z-10 mt-16 flex justify-center [perspective:1400px]">
        <motion.div style={{ rotateX, scale, y }} className="origin-top">
          <Phone layers={{ island: true, wallpaper: true, dock: true, pet: true }} />
        </motion.div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ the story: one phone, customized app by app as you scroll */
const LAYER: Record<string, keyof Layers> = { popnotch: "island", materialyoulivewallpapers: "wallpaper", dockbar: "dock", pupppy: "pet", newring: "ring" };
const STORY: Record<string, string> = {
  popnotch: "Your camera cutout becomes a living island: music, calls and messages, right where your eyes already are.",
  materialyoulivewallpapers: "Hundreds of animated Material You wallpapers that move, morph and theme your whole phone to match.",
  dockbar: "The dock Android never had. Your favourite apps one tap away, from anywhere.",
  pupppy: "A tiny pixel pet that lives on your screen. It walks, naps, sings along to your music and keeps you company.",
  newring: "A glowing battery ring wrapped around your punch-hole camera, with charging animations you'll actually want to watch.",
};

export function Story() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const steps = heroes.length + 1;
  const [active, setActive] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (v) => setActive(Math.min(steps - 1, Math.floor(v * steps * 0.999))));
  const current = active > 0 ? heroes[active - 1] : null;
  const layers: Layers = {};
  heroes.slice(0, active).forEach((h) => { if (LAYER[h.slug]) layers[LAYER[h.slug]] = true; });
  if (current && LAYER[current.slug] === "ring") layers.island = false; // both live on the camera: show the ring
  const bar = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="story" ref={ref} style={{ height: `${steps * 90 + 40}vh` }} className="relative">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden pt-14 md:pt-0">
        <div className="pointer-events-none absolute inset-0 transition-colors duration-1000" style={{ background: current ? `radial-gradient(60% 60% at 70% 50%, ${current.color}14, transparent 70%)` : "transparent" }} />
        <div className="mx-auto grid w-full max-w-6xl items-center gap-4 px-6 md:grid-cols-[1fr_auto] md:gap-10">
          <div className="relative">
            <div className="mb-6 hidden text-xs font-bold tracking-[.25em] text-accent uppercase md:block">One phone · {heroes.length} apps</div>
            <div className="relative min-h-[210px] md:min-h-[340px]">
              {[null, ...heroes].map((h, i) => (
                <motion.div key={h?.slug ?? "stock"} className="absolute inset-0" initial={false}
                  animate={i === active ? { opacity: 1, y: 0, filter: "blur(0px)" } : { opacity: 0, y: i < active ? -40 : 40, filter: "blur(8px)" }}
                  transition={{ duration: 0.6, ease: EASE }} style={{ pointerEvents: i === active ? "auto" : "none" }}>
                  {h ? (
                    <>
                      <div className="flex items-center gap-4">
                        <img src={h.icon} alt="" className="size-12 rounded-[22%] shadow-2xl md:size-16" />
                        <div>
                          <div className="text-sm font-semibold text-soft">0{i} / 0{heroes.length}</div>
                          <h2 className="text-3xl font-bold tracking-tight md:text-5xl">{h.name}</h2>
                        </div>
                      </div>
                      <p className="mt-3 max-w-md text-base leading-relaxed text-ink/85 md:mt-6 md:text-xl">{STORY[h.slug] ?? h.description}</p>
                      <PlayButton href={h.play} label={`Get ${h.name}`} className="mt-4 md:mt-8" />
                    </>
                  ) : (
                    <>
                      <h2 className="text-3xl font-bold tracking-tight md:text-6xl">This is a phone.<br /><span className="text-soft">Let's make it yours.</span></h2>
                      <p className="mt-3 max-w-md text-base leading-relaxed text-soft md:mt-6 md:text-xl">Keep scrolling. Each app changes one thing, and they all work together.</p>
                    </>
                  )}
                </motion.div>
              ))}
            </div>
            <div className="mt-5 flex items-center gap-3 md:mt-10">
              {heroes.map((h, i) => {
                const state = i + 1 === active ? "new" : i + 1 < active ? "on" : "off";
                return (
                  <motion.span key={h.slug} title={h.name} animate={{ scale: state === "new" ? 1.12 : 1, opacity: state === "off" ? 0.25 : 1 }} transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    className="relative block size-9 rounded-[24%] md:size-10" style={{ boxShadow: state === "new" ? `0 0 0 2px #0D0E11, 0 0 0 4px ${h.color}` : undefined }}>
                    <img src={h.icon} alt="" className={cn("size-full rounded-[24%]", state === "off" && "grayscale")} />
                  </motion.span>
                );
              })}
            </div>
          </div>
          <div className="relative flex justify-center">
            <div className="h-[430px] md:h-auto">
              <Phone layers={layers} focus={current && LAYER[current.slug] ? { layer: LAYER[current.slug], name: current.name, icon: current.icon, color: current.color } : undefined} className="relative origin-top scale-[.66] md:scale-100" />
            </div>
          </div>
        </div>
        <motion.div className="absolute bottom-0 left-0 h-[2px] bg-accent" style={{ width: bar }} />
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ marquee with blurred edges */
export function IconMarquee() {
  const row = [...apps, ...apps];
  const Row = ({ reverse = false }: { reverse?: boolean }) => (
    <div className="flex w-max gap-5" style={{ animation: `${reverse ? "marquee-rev" : "marquee"} ${apps.length * 2.4}s linear infinite` }}>
      {row.map((a, i) => (
        <a key={i} href={a.play} target="_blank" rel="noreferrer" className="group flex items-center gap-3 rounded-2xl border border-line bg-panel py-2.5 pr-5 pl-2.5 transition hover:border-white/25">
          <img src={a.icon} alt="" className="size-11 rounded-[24%]" loading="lazy" />
          <span className="text-sm font-semibold whitespace-nowrap text-ink/85 group-hover:text-ink">{a.name}</span>
        </a>
      ))}
    </div>
  );
  return (
    <section className="relative space-y-5 overflow-hidden py-24 [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
      <Row />
      <Row reverse />
    </section>
  );
}

/* ------------------------------------------------------------------ app cards: spotlight + 3D tilt */
function AppCard({ a, big = false }: { a: App; big?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const privacy = privacyUrl(a.slug);
  const rx = useSpring(0, { stiffness: 200, damping: 18 });
  const ry = useSpring(0, { stiffness: 200, damping: 18 });
  const onMove = (e: MouseEvent) => {
    const r = ref.current!.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    ref.current!.style.setProperty("--x", `${x * 100}%`);
    ref.current!.style.setProperty("--y", `${y * 100}%`);
    rx.set((0.5 - y) * 8);
    ry.set((x - 0.5) * 10);
  };
  return (
    <motion.div ref={ref} onMouseMove={onMove} onMouseLeave={() => { rx.set(0); ry.set(0); }}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.7, ease: EASE }}
      className={cn("group relative flex flex-col overflow-hidden rounded-[28px] border border-white/[.08] bg-panel p-6 transition-colors hover:border-white/20", big && "md:col-span-2 md:row-span-1")}>
      <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" style={{ background: `radial-gradient(420px circle at var(--x,50%) var(--y,50%), ${a.color}26, transparent 55%)` }} />
      <div className="relative flex items-start justify-between">
        <img src={a.icon} alt="" className={cn("rounded-[24%] shadow-xl transition-transform duration-500 group-hover:scale-105 group-hover:-rotate-3", big ? "size-20" : "size-14")} loading="lazy" />
        <ArrowUpRight className="size-5 text-mute transition group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </div>
      <h3 className={cn("relative mt-5 font-bold tracking-tight", big ? "text-2xl" : "text-lg")}>
        {/* the whole card opens the app on Play; the privacy link sits above that */}
        <a href={a.play} target="_blank" rel="noreferrer" className="after:absolute after:inset-0 after:content-['']">{a.name}</a>
      </h3>
      {a.tagline && <div className="relative text-sm font-medium" style={{ color: a.color }}>{a.tagline}</div>}
      <p className="relative mt-2 text-sm leading-relaxed text-soft">{a.description}</p>
      {privacy && (
        <a href={privacy} target={privacy.startsWith("/") ? undefined : "_blank"} rel="noreferrer" className="relative z-10 mt-auto self-start pt-4 text-xs font-semibold text-mute underline-offset-4 transition hover:text-ink hover:underline">
          Privacy Policy
        </a>
      )}
    </motion.div>
  );
}

export function Collection() {
  const cats = useMemo(() => ["All", ...Array.from(new Set(apps.map((a) => a.category)))], []);
  const [cat, setCat] = useState("All");
  const list = cat === "All" ? apps : apps.filter((a) => a.category === cat);
  return (
    <section id="apps" className="mx-auto max-w-6xl px-6 py-28">
      <Reveal>
        <div className="text-xs font-bold tracking-[.25em] text-accent uppercase">The collection</div>
        <h2 className="mt-4 text-5xl font-bold tracking-tight md:text-7xl">{apps.length} apps, <span className="text-soft">and counting.</span></h2>
      </Reveal>
      <div className="mt-10 flex flex-wrap gap-2">
        {cats.map((c) => (
          <button key={c} onClick={() => setCat(c)} className={cn("relative rounded-full px-4 py-2 text-sm font-semibold transition", cat === c ? "text-graphite" : "text-soft hover:text-ink")}>
            {cat === c && <motion.span layoutId="chip" className="absolute inset-0 rounded-full bg-ink" transition={{ type: "spring", stiffness: 380, damping: 30 }} />}
            <span className="relative">{c}{c !== "All" && <span className="ml-1.5 opacity-50">{apps.filter((a) => a.category === c).length}</span>}</span>
          </button>
        ))}
      </div>
      <motion.div layout className="mt-8 grid grid-flow-dense gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((a) => <AppCard key={a.slug} a={a} big={!!a.priority && cat === "All" && (a.priority ?? 9) <= 2} />)}
      </motion.div>
    </section>
  );
}

/* ------------------------------------------------------------------ the icon flood (StickerFlood with our app icons) */
export function Flood() {
  return (
    <section className="relative bg-[#121317]">
      <div className="pointer-events-none absolute inset-x-0 top-[20svh] z-0 flex flex-col items-center px-6 text-center">
        <div className="text-xs font-bold tracking-[.25em] text-accent uppercase">Go on, play with them</div>
        <h2 className="mt-4 text-[clamp(2.6rem,7.5vw,7rem)] leading-[.92] font-bold tracking-[-0.04em]">Every app,<br /><span className="text-soft">made to be yours.</span></h2>
        <p className="mt-6 text-soft">Move through them. Press and hold to pour.</p>
      </div>
      <StickerFlood images={apps.map((a) => a.icon)} fill={0.32} size={0.075} className="relative z-10" />
    </section>
  );
}

/* ------------------------------------------------------------------ manifesto: words light up as you read */
function Word({ children, range, progress }: { children: string; range: [number, number]; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return <motion.span style={{ opacity }} className="mr-[0.25em] inline-block">{children}</motion.span>;
}

export function Manifesto() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "end 0.45"] });
  const text = "Apps got heavy. Subscriptions for everything, accounts for nothing, clutter in every corner. We think small tools deserve small, honest prices. So we make little apps that do one thing beautifully, price them fairly, and keep making them better.";
  const words = text.split(" ");
  return (
    <section id="why" className="mx-auto max-w-5xl px-6 py-36">
      <div className="text-xs font-bold tracking-[.25em] text-accent uppercase">Why a dollar</div>
      <div ref={ref} className="mt-8 text-[clamp(1.8rem,4.2vw,3.6rem)] leading-[1.15] font-semibold tracking-tight">
        {words.map((w, i) => <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>{w}</Word>)}
      </div>
      <div className="mt-20 grid gap-4 md:grid-cols-3">
        {[
          ["Made by one person", "Every app is designed, built and looked after by the same maker. Write in, and the person who made it replies."],
          ["Built for Android", "Punch-hole cameras, Material You, launchers, widgets, themed icons. Made for the phone you actually have."],
          ["Priced small, on purpose", "Small tools should cost like small tools. Fair prices, kept fair."],
        ].map(([t, d], i) => (
          <Reveal key={t} delay={i * 0.1}>
            <div className="h-full rounded-[28px] border border-white/[.08] bg-panel p-7">
              <div className="text-sm font-bold tracking-[.2em] text-accent">0{i + 1}</div>
              <h3 className="mt-4 text-xl font-bold">{t}</h3>
              <p className="mt-2 leading-relaxed text-soft">{d}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ the maker + a Pixelots parade */
export function Maker() {
  const pixelots = heroes.find((h) => h.slug === "pupppy");
  const pets = ["cat", "puppy", "husky", "hamster", "panda", "bunny", "fox", "bear"];
  const frames: Record<string, number> = { hamster: 12, bunny: 5 };
  return (
    <section id="maker" className="relative overflow-hidden py-32">
      <div className="mx-auto max-w-5xl px-6 text-center">
        <Reveal>
          <h2 className="text-5xl font-bold tracking-tight md:text-7xl">Made by <span className="text-accent">one person.</span></h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-soft">
            Not a studio of hundreds. One developer making the small things I wanted on my own phone, then sharing them.
          </p>
        </Reveal>
      </div>
      <div className="relative mt-20 h-[90px]">
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
        {pets.map((p, i) => (
          <div key={p} className="absolute bottom-0 left-0" style={{ animation: `parade 26s linear ${-i * 3.25}s infinite` }}>
            <Sprite src={`/sprites/${p}-walk.png`} frames={frames[p] ?? 4} scale={4} fps={p === "hamster" ? 16 : 7} />
          </div>
        ))}
      </div>
      {pixelots && (
        <p className="mt-6 text-center text-sm text-soft">
          These are the <a href={pixelots.play} target="_blank" rel="noreferrer" className="font-semibold text-ink underline decoration-accent/60 underline-offset-4 hover:decoration-accent">Pixelots</a>. They live on your screen too.
        </p>
      )}
    </section>
  );
}

/* ------------------------------------------------------------------ footer: giant wordmark rises in */
export function Footer() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const y = useTransform(scrollYProgress, [0, 1], ["40%", "0%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [0, 1]);
  return (
    <footer ref={ref} className="relative overflow-hidden border-t border-white/[.06] pt-24">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-6 md:flex-row md:items-end md:justify-between">
        <div>
          <h3 className="text-4xl font-bold tracking-tight md:text-5xl">Make your Android <span className="text-accent">yours.</span></h3>
          <p className="mt-4 max-w-md text-soft">Every app is on Google Play. New ones arrive all the time.</p>
          <PlayBadge href={DEV_PAGE} className="mt-7 h-14" />
          <p className="mt-6 text-sm text-soft">Questions or ideas? <a href="mailto:dev@1dollarapps.com" className="font-semibold text-ink underline decoration-accent/60 underline-offset-4 hover:decoration-accent">dev@1dollarapps.com</a></p>
        </div>
        <div className="grid grid-cols-2 gap-x-12 gap-y-2 text-sm text-soft">
          {heroes.map((h) => <a key={h.slug} href={h.play} target="_blank" rel="noreferrer" className="transition hover:text-ink">{h.name}</a>)}
          <a href="#apps" className="transition hover:text-ink">All apps</a>
        </div>
      </div>
      <motion.div style={{ y, opacity }} className="pointer-events-none mt-16 select-none text-center leading-[.8]">
        <span className="bg-gradient-to-b from-ink/25 to-ink/0 bg-clip-text text-[17vw] font-extrabold tracking-[-0.05em] text-transparent">1 Dollar Apps</span>
      </motion.div>
      <div className="mx-auto flex max-w-6xl justify-between px-6 py-6 text-xs text-mute">
        <span>© {new Date().getFullYear()} 1 Dollar Apps · <a href="mailto:dev@1dollarapps.com" className="transition hover:text-ink">dev@1dollarapps.com</a></span>
        <span><a href="/privacy/" className="transition hover:text-ink">Privacy policies</a> · Android is a trademark of Google LLC.</span>
      </div>
    </footer>
  );
}

/* ------------------------------------------------------------------ helpers */
export function Reveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  return (
    <motion.div initial={{ opacity: 0, y: 30, filter: "blur(6px)" }} whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.9, ease: EASE, delay }}>
      {children}
    </motion.div>
  );
}

/** A thin accent progress line at the very top of the page. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  useEffect(() => undefined, []);
  return <motion.div className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-accent" style={{ scaleX }} />;
}
