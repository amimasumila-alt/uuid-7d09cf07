import { useEffect, useRef, useState } from "react";
import {
  useScrollReveal,
  useScrollProgress,
  useScrollY,
  useCursor,
} from "./hooks";

/* ---------------- Custom Cursor ---------------- */
function Cursor() {
  const { dot, ring } = useCursor();
  return (
    <>
      <div ref={dot} className="cursor-dot hidden md:block" />
      <div ref={ring} className="cursor-ring hidden md:block" />
    </>
  );
}

/* ---------------- Animated counter ---------------- */
function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const [val, setVal] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          const dur = 1600;
          const start = performance.now();
          const tick = (now: number) => {
            const p = Math.min((now - start) / dur, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            setVal(Math.round(eased * to));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
          io.disconnect();
        }
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [to]);
  return (
    <span ref={ref}>
      {val}
      {suffix}
    </span>
  );
}

/* ---------------- Marquee ---------------- */
function Marquee({
  items,
  reverse = false,
}: {
  items: string[];
  reverse?: boolean;
}) {
  const row = [...items, ...items];
  return (
    <div className="overflow-hidden border-y border-white/10 bg-coal py-4">
      <div className={`marquee-track ${reverse ? "reverse" : ""}`}>
        {row.map((it, i) => (
          <span
            key={i}
            className="mx-8 font-display text-3xl uppercase tracking-tight text-bone/90 md:text-5xl"
          >
            {it}
            <span className="mx-8 text-blood">/</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/* ---------------- Navigation ---------------- */
function Nav() {
  const progress = useScrollProgress();
  const [open, setOpen] = useState(false);
  const links = ["Manifesto", "Machines", "Divisions", "Join"];
  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 mix-blend-difference">
        <div className="flex items-center justify-between px-5 py-5 md:px-10">
          <a
            href="#top"
            className="font-display text-2xl uppercase leading-none tracking-tight text-white md:text-3xl"
          >
            Noc<span className="text-blood">●</span>turne
          </a>
          <nav className="hidden gap-8 md:flex">
            {links.map((l) => (
              <a
                key={l}
                href={`#${l.toLowerCase()}`}
                className="group relative font-body text-xs uppercase tracking-[0.25em] text-white"
              >
                {l}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-blood transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>
          <button
            onClick={() => setOpen((o) => !o)}
            className="flex h-8 w-8 flex-col items-center justify-center gap-1.5 md:hidden"
            aria-label="Menu"
          >
            <span
              className={`h-0.5 w-7 bg-white transition ${open ? "translate-y-2 rotate-45" : ""}`}
            />
            <span
              className={`h-0.5 w-7 bg-white transition ${open ? "opacity-0" : ""}`}
            />
            <span
              className={`h-0.5 w-7 bg-white transition ${open ? "-translate-y-2 -rotate-45" : ""}`}
            />
          </button>
        </div>
        {/* progress bar */}
        <div className="h-px w-full bg-white/10">
          <div
            className="h-full bg-blood"
            style={{ width: `${progress * 100}%` }}
          />
        </div>
      </header>

      {/* mobile menu */}
      <div
        className={`fixed inset-0 z-40 flex flex-col items-center justify-center gap-8 bg-void transition-all duration-500 md:hidden ${
          open
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      >
        {links.map((l) => (
          <a
            key={l}
            href={`#${l.toLowerCase()}`}
            onClick={() => setOpen(false)}
            className="font-display text-5xl uppercase text-bone"
          >
            {l}
          </a>
        ))}
      </div>
    </>
  );
}

/* ---------------- Hero ---------------- */
function Hero() {
  const y = useScrollY();
  const [time, setTime] = useState("");
  useEffect(() => {
    const t = setInterval(
      () =>
        setTime(
          new Date().toLocaleTimeString("en-GB", {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
          }),
        ),
      1000,
    );
    return () => clearInterval(t);
  }, []);

  return (
    <section id="top" className="relative h-[100svh] overflow-hidden">
      {/* parallax bg */}
      <div
        className="absolute inset-0 scale-110"
        style={{ transform: `translateY(${y * 0.35}px) scale(1.1)` }}
      >
        <img
          src="/images/hero-car.jpg"
          alt="Nocturne hypercar at night"
          className="h-full w-full object-cover"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-void via-void/30 to-void/70" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(225,6,0,0.35),transparent_55%)]" />

      {/* corner HUD */}
      <div className="absolute left-5 top-24 z-10 font-body text-[10px] uppercase tracking-[0.3em] text-bone/60 md:left-10">
        <p>52.5200° N</p>
        <p>13.4050° E</p>
      </div>
      <div className="absolute right-5 top-24 z-10 text-right font-body text-[10px] uppercase tracking-[0.3em] text-bone/60 md:right-10">
        <p className="text-blood">● Live</p>
        <p>{time}</p>
      </div>

      {/* headline */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-5 text-center">
        <p className="mb-5 font-body text-[11px] uppercase tracking-[0.5em] text-bone/70 md:text-sm">
          Night Racing Division — Est. MMXXVI
        </p>
        <h1 className="font-display text-[18vw] uppercase leading-[0.82] tracking-tight md:text-[12vw]">
          <span
            className="glitch flicker block text-bone"
            data-text="OWN THE"
          >
            OWN THE
          </span>
          <span className="block text-blood drop-shadow-[0_0_40px_rgba(225,6,0,0.6)]">
            DARK
          </span>
        </h1>
        <p className="mt-6 max-w-xl font-body text-sm text-bone/70 md:text-lg">
          An underground collective of machines and drivers built for the
          hours the sun forgot. No rules. No daylight. No mercy.
        </p>
        <a
          href="#join"
          data-hover
          className="group mt-10 inline-flex items-center gap-3 bg-blood px-10 py-4 font-body text-xs font-bold uppercase tracking-[0.3em] text-white transition hover:bg-bone hover:text-void shadow-glow-red"
        >
          Enter The Night
          <span className="transition-transform group-hover:translate-x-1">
            →
          </span>
        </a>
      </div>

      {/* scroll cue */}
      <div className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 font-body text-[10px] uppercase tracking-[0.4em] text-bone/50">
        <span className="inline-block animate-bounce">Scroll ↓</span>
      </div>
    </section>
  );
}

/* ---------------- Manifesto ---------------- */
function Manifesto() {
  return (
    <section id="manifesto" className="relative bg-void px-5 py-28 md:px-10 md:py-40">
      <div className="mx-auto max-w-6xl">
        <p className="reveal mb-10 font-body text-xs uppercase tracking-[0.4em] text-blood">
          01 — Manifesto
        </p>
        <h2 className="reveal font-black text-3xl uppercase leading-[1.05] md:text-6xl">
          We don't <span className="text-stroke-red">chase</span> speed.
          <br />
          We <span className="text-blood">become</span> it. The road is a{" "}
          <span className="text-stroke">canvas</span> and the night is our{" "}
          <span className="text-blood">ink.</span>
        </h2>
        <div className="mt-16 grid gap-10 border-t border-white/10 pt-12 md:grid-cols-3">
          {[
            {
              t: "Born in Shadow",
              d: "Engineered in silence, tuned in the dark. Every machine is forged to disappear into the night and reappear as a memory.",
            },
            {
              t: "No Compromise",
              d: "We strip away the unnecessary. What remains is pure intent — raw torque, brutal aero, zero excuses.",
            },
            {
              t: "One Tribe",
              d: "A brotherhood of throttle and nerve. To wear the mark is to belong to something that never sleeps.",
            },
          ].map((c, i) => (
            <div key={i} className="reveal" style={{ transitionDelay: `${i * 0.1}s` }}>
              <h3 className="font-display text-2xl uppercase text-bone">
                {c.t}
              </h3>
              <p className="mt-3 font-body text-sm leading-relaxed text-smoke">
                {c.d}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Stats ---------------- */
function Stats() {
  const stats = [
    { n: 312, s: "", l: "Top Speed km/h" },
    { n: 0, s: "→3", l: "Seconds 0–100" },
    { n: 24, s: "", l: "Cities Conquered" },
    { n: 1, s: "of 1", l: "Every Build" },
  ];
  return (
    <section className="border-y border-white/10 bg-coal px-5 py-20 md:px-10">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-10 md:grid-cols-4">
        {stats.map((st, i) => (
          <div key={i} className="reveal text-center md:text-left" style={{ transitionDelay: `${i * 0.08}s` }}>
            <div className="font-display text-5xl text-bone md:text-7xl">
              <Counter to={st.n} suffix={st.s} />
            </div>
            <p className="mt-2 font-body text-[10px] uppercase tracking-[0.25em] text-smoke md:text-xs">
              {st.l}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------------- Machines / Gallery ---------------- */
function Machines() {
  const items = [
    {
      img: "/images/engine.jpg",
      tag: "Powertrain",
      title: "Phantom V12",
      desc: "Hand-built twin-turbo heart. 880 horses screaming through the void.",
    },
    {
      img: "/images/driver.jpg",
      tag: "The Pilot",
      title: "Ghost Protocol",
      desc: "Faceless. Fearless. The driver is the weapon — the car just obeys.",
    },
  ];
  return (
    <section id="machines" className="bg-void px-5 py-28 md:px-10 md:py-40">
      <div className="mx-auto max-w-6xl">
        <p className="reveal mb-10 font-body text-xs uppercase tracking-[0.4em] text-blood">
          02 — The Machines
        </p>
        <h2 className="reveal mb-16 font-black text-4xl uppercase leading-none md:text-7xl">
          Forged for the
          <br />
          <span className="text-stroke">witching hour</span>
        </h2>
        <div className="grid gap-8 md:grid-cols-2">
          {items.map((it, i) => (
            <article
              key={i}
              data-hover
              className="group relative overflow-hidden border border-white/10 bg-coal"
            >
              <div className="clip-reveal h-[360px] overflow-hidden md:h-[480px]">
                <img
                  src={it.img}
                  alt={it.title}
                  className="h-full w-full object-cover transition-transform duration-[1.2s] group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-void via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 p-6 md:p-8">
                <span className="font-body text-[10px] uppercase tracking-[0.3em] text-blood">
                  {it.tag}
                </span>
                <h3 className="font-display text-4xl uppercase text-bone md:text-5xl">
                  {it.title}
                </h3>
                <p className="mt-2 max-w-sm font-body text-sm text-smoke">
                  {it.desc}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Divisions / Features ---------------- */
function Divisions() {
  const rows = [
    {
      n: "/01",
      title: "Midnight Runs",
      desc: "Invite-only convoys threading dead highways from dusk till the first grey light.",
    },
    {
      n: "/02",
      title: "The Forge",
      desc: "Bespoke builds. We tear machines down to the bone and resurrect them as predators.",
    },
    {
      n: "/03",
      title: "Black Ops Telemetry",
      desc: "Real-time data, encrypted. Your numbers, your ghost laps, your secrets — kept in the dark.",
    },
  ];
  return (
    <section id="divisions" className="bg-coal px-5 py-28 md:px-10 md:py-40">
      <div className="mx-auto max-w-6xl">
        <p className="reveal mb-10 font-body text-xs uppercase tracking-[0.4em] text-blood">
          03 — Divisions
        </p>
        <div className="border-t border-white/10">
          {rows.map((r, i) => (
            <div
              key={i}
              data-hover
              className="reveal group flex cursor-none items-baseline justify-between gap-4 border-b border-white/10 py-8 transition-colors hover:bg-void md:py-12"
            >
              <div className="flex items-baseline gap-4 md:gap-10">
                <span className="font-body text-xs text-blood md:text-base">
                  {r.n}
                </span>
                <h3 className="font-display text-3xl uppercase text-bone transition-all duration-300 group-hover:translate-x-3 group-hover:text-blood md:text-6xl">
                  {r.title}
                </h3>
              </div>
              <p className="hidden max-w-xs text-right font-body text-sm text-smoke md:block">
                {r.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- CTA / Join ---------------- */
function Join() {
  return (
    <section
      id="join"
      className="relative overflow-hidden bg-void px-5 py-32 text-center md:px-10 md:py-48"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(225,6,0,0.25),transparent_60%)]" />
      <div className="relative z-10 mx-auto max-w-4xl">
        <p className="reveal font-body text-xs uppercase tracking-[0.4em] text-blood">
          04 — The Initiation
        </p>
        <h2 className="reveal mt-6 font-display text-[15vw] uppercase leading-[0.85] md:text-[9vw]">
          Become a
          <br />
          <span className="text-blood drop-shadow-[0_0_50px_rgba(225,6,0,0.7)]">
            Nocturnal
          </span>
        </h2>
        <p className="reveal mx-auto mt-8 max-w-md font-body text-sm text-smoke md:text-base">
          Membership is earned, not bought. Drop your signal into the void.
          If you're worthy, the night will find you.
        </p>
        <form
          onSubmit={(e) => e.preventDefault()}
          className="reveal mx-auto mt-12 flex max-w-md flex-col gap-3 sm:flex-row"
        >
          <input
            type="email"
            required
            placeholder="your@signal.com"
            className="flex-1 border border-white/20 bg-transparent px-5 py-4 font-body text-sm text-bone placeholder:text-smoke focus:border-blood focus:outline-none"
          />
          <button
            data-hover
            className="bg-blood px-8 py-4 font-body text-xs font-bold uppercase tracking-[0.3em] text-white transition hover:bg-bone hover:text-void"
          >
            Apply
          </button>
        </form>
      </div>
    </section>
  );
}

/* ---------------- Footer ---------------- */
function Footer() {
  return (
    <footer className="border-t border-white/10 bg-coal px-5 py-14 md:px-10">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <a
            href="#top"
            className="font-display text-5xl uppercase leading-none text-bone md:text-7xl"
          >
            Noc<span className="text-blood">●</span>turne
          </a>
          <div className="flex gap-6 font-body text-xs uppercase tracking-[0.25em] text-smoke">
            {["Instagram", "Telegram", "Discord", "X"].map((s) => (
              <a
                key={s}
                href="#"
                data-hover
                className="transition hover:text-blood"
              >
                {s}
              </a>
            ))}
          </div>
        </div>
        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-white/10 pt-6 font-body text-[10px] uppercase tracking-[0.25em] text-smoke md:flex-row">
          <p>© MMXXVI Nocturne Division — All shadows reserved</p>
          <p>Drive responsibly. Or don't. We won't tell.</p>
        </div>
      </div>
    </footer>
  );
}

/* ---------------- App ---------------- */
export default function App() {
  useScrollReveal();
  return (
    <div className="grain scanlines relative bg-void">
      <Cursor />
      <Nav />
      <Hero />
      <Marquee
        items={["No Rules", "No Daylight", "No Mercy", "Pure Velocity"]}
      />
      <Manifesto />
      <Stats />
      <Machines />
      <Marquee
        items={["880 HP", "Twin Turbo", "Carbon Soul", "Built In Darkness"]}
        reverse
      />
      <Divisions />
      <Join />
      <Footer />
    </div>
  );
}
