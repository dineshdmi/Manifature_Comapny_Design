import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";

import heroMachine from "@/assets/hero-machine.jpg";
import prodDifferential from "@/assets/prod-differential.jpg";
import prodAluminium from "@/assets/prod-aluminium.jpg";
import prodMachined from "@/assets/prod-machined.jpg";
import prodFerrous from "@/assets/prod-ferrous.jpg";

import { TiltCard } from "@/components/site/tilt-card";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Norden Forgeworks — 4 Million Precision Parts Every Month" },
      {
        name: "description",
        content:
          "European precision manufacturing — 4.2M parts/month across 280+ SKUs. Automotive, energy and industrial components engineered in Rotterdam.",
      },
    ],
  }),
  component: Index,
});

function useCounter(target: number, duration = 2000, start = false) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!start) return;
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min((t - t0) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(Math.floor(eased * target));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration, start]);
  return value;
}

function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const [started, setStarted] = useState(false);
  useEffect(() => setStarted(true), []);
  const parts = useCounter(4, 1800, started);
  const varieties = useCounter(280, 1800, started);
  const years = useCounter(28, 1800, started);

  return (
    <section ref={ref} className="relative min-h-[100vh] overflow-hidden">
      <motion.div style={{ y, scale }} className="absolute inset-0 z-0">
        <img
          src={heroMachine}
          alt="Precision CNC machining floor"
          className="h-full w-full object-cover opacity-60 dark:opacity-70"
          width={1920}
          height={1200}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/70 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-background to-transparent" />
      </motion.div>

      <div className="industrial-grid absolute inset-0 z-[1] opacity-40" />

      <motion.div
        style={{ opacity }}
        className="pointer-events-none absolute -right-40 top-1/3 z-[1] size-[600px] rounded-full border-[3px] border-dashed border-primary/15"
      >
        <div
          className="h-full w-full rounded-full border-[2px] border-primary/10"
          style={{ animation: "spin-slow 40s linear infinite" }}
        />
      </motion.div>

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 pb-24 pt-16 lg:grid-cols-12 lg:pt-24">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.32, 0.72, 0, 1] }}
          className="lg:col-span-8"
        >
          <div className="mono-tag mb-8 inline-flex items-center gap-3">
            <span className="relative flex size-2">
              <span
                className="absolute inline-flex h-full w-full rounded-full bg-primary opacity-60"
                style={{ animation: "pulse-glow 2s ease-in-out infinite" }}
              />
              <span className="relative inline-flex size-2 rounded-full bg-primary" />
            </span>
            European Tier-1 Manufacturing Partner
          </div>

          <h1 className="font-display text-[clamp(3.5rem,10vw,9rem)] font-black uppercase leading-[0.85] tracking-tighter">
            {parts}.2 Million
            <br />
            <span className="text-primary">Parts</span>{" "}
            <span className="text-muted-foreground">Monthly.</span>
          </h1>

          <p className="mt-10 max-w-xl text-lg leading-relaxed text-muted-foreground">
            From our Rotterdam facility we ship <span className="text-foreground">4.2 million high-tolerance components</span> a month
            across <span className="text-foreground">280+ SKUs</span> — with sub-micron accuracy and a zero-defect discipline.
          </p>

          <div className="mt-12 flex flex-wrap gap-4">
            <Link
              to="/capabilities"
              className="group inline-flex items-center gap-3 rounded-sm bg-primary px-8 py-4 font-display text-sm font-bold uppercase tracking-wider text-primary-foreground transition-all hover:shadow-[var(--shadow-glow)]"
            >
              Explore Capabilities
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </Link>
            <Link
              to="/quality"
              className="inline-flex items-center gap-3 rounded-sm border border-border bg-surface/40 px-8 py-4 font-display text-sm font-bold uppercase tracking-wider backdrop-blur hover:border-primary/40"
            >
              Quality Standards ↓
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-col justify-end gap-4 lg:col-span-4"
        >
          <TiltCard className="rounded-sm border border-border bg-surface/60 p-6 backdrop-blur-md">
            <div className="mono-tag mb-3">Component SKUs</div>
            <div className="font-display text-5xl font-black tracking-tighter">{varieties}+</div>
            <div className="mt-4 h-1 w-full overflow-hidden bg-border">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "82%" }}
                transition={{ duration: 1.5, delay: 0.6 }}
                className="h-full bg-primary"
              />
            </div>
          </TiltCard>
          <TiltCard className="rounded-sm border border-border bg-surface/60 p-6 backdrop-blur-md">
            <div className="mono-tag mb-3">Years Manufacturing</div>
            <div className="font-display text-5xl font-black tracking-tighter">{years}</div>
            <div className="mt-2 text-sm text-muted-foreground">Continuous production since 1998.</div>
          </TiltCard>
        </motion.div>
      </div>

      <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2">
        <div className="mono-tag flex flex-col items-center gap-2 text-muted-foreground">
          Scroll
          <div className="h-8 w-px bg-gradient-to-b from-primary to-transparent" />
        </div>
      </div>
    </section>
  );
}

const PRODUCTS = [
  { title: "Transmission Housings", img: prodDifferential, tag: "01 // Drivetrain", desc: "High-torque assemblies" },
  { title: "Aluminium HPDC", img: prodAluminium, tag: "02 // Castings", desc: "Structural lightweight parts" },
  { title: "CNC Machined Parts", img: prodMachined, tag: "03 // Machining", desc: "Sub-micron tolerance" },
  { title: "Ferrous Castings", img: prodFerrous, tag: "04 // Foundry", desc: "Heavy iron & steel components" },
];

function ProductsPreview() {
  return (
    <section className="relative border-y border-border bg-surface/30 py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="mono-tag mb-4">Production Scope</div>
            <h2 className="max-w-2xl font-display text-4xl font-black uppercase leading-none tracking-tighter md:text-6xl">
              Core Manufacturing <span className="text-primary">Segments</span>
            </h2>
          </div>
          <div className="max-w-sm text-muted-foreground">
            Four specialised production verticals feeding European Tier-1 automotive, energy and industrial supply chains.
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          {PRODUCTS.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className={i % 2 === 1 ? "lg:translate-y-10" : ""}
            >
              <TiltCard className="group relative overflow-hidden rounded-sm border border-border bg-surface">
                <div className="relative aspect-[3/4] overflow-hidden">
                  <img
                    src={p.img}
                    alt={p.title}
                    loading="lazy"
                    width={800}
                    height={1000}
                    className="h-full w-full scale-105 object-cover grayscale transition-all duration-700 group-hover:scale-110 group-hover:grayscale-0"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
                  <div className="mono-tag absolute left-4 top-4">{p.tag}</div>
                </div>
                <div className="flex items-center justify-between p-6">
                  <div>
                    <h3 className="font-display text-lg font-black uppercase tracking-tight">
                      {p.title}
                    </h3>
                    <p className="mt-1 text-xs text-muted-foreground">{p.desc}</p>
                  </div>
                  <div className="flex size-9 items-center justify-center border border-border text-muted-foreground transition-all group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                    →
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link to="/capabilities" className="mono-tag inline-flex items-center gap-2 hover:opacity-80">
            View Full Capabilities →
          </Link>
        </div>
      </div>
    </section>
  );
}

function Process() {
  const steps = [
    { n: "01", t: "Design", d: "DFM & engineering consultation" },
    { n: "02", t: "Development", d: "Rapid prototyping & tooling" },
    { n: "03", t: "Production", d: "Automated volume manufacturing" },
    { n: "04", t: "Inspection", d: "CMM & NDT validation" },
  ];
  return (
    <section className="relative overflow-hidden bg-primary py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 flex items-center justify-between">
          <div className="mono-tag text-primary-foreground/70">Our Process</div>
          <div className="mono-tag text-primary-foreground/70">04 Stages</div>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative"
            >
              <div className="font-mono text-xs font-bold uppercase tracking-[0.3em] text-primary-foreground/60">
                Phase {s.n}
              </div>
              <div className="mt-4 flex items-baseline gap-4">
                <span className="font-display text-6xl font-black italic text-primary-foreground/20">
                  {s.n}
                </span>
                <span className="font-display text-3xl font-black uppercase tracking-tight text-primary-foreground">
                  {s.t}
                </span>
              </div>
              <p className="mt-3 text-sm text-primary-foreground/70">{s.d}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Clients() {
  const logos = ["AURELIA MOTORS", "HELVEN ENERGY", "KRONOS DRIVES", "NILSSEN AERO", "STAHL & VOGT", "PORTMAX", "LUXOR HYDRAULICS", "MERIDIAN OEM"];
  const row = [...logos, ...logos];
  return (
    <section className="border-y border-border bg-surface/30 py-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mono-tag mb-8 text-center">Trusted Across Europe</div>
        <div className="overflow-hidden">
          <div className="flex w-max gap-16" style={{ animation: "marquee 40s linear infinite" }}>
            {row.map((l, i) => (
              <span
                key={`${l}-${i}`}
                className="font-display text-2xl font-black tracking-tight text-muted-foreground/60 hover:text-foreground"
              >
                {l}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="relative overflow-hidden py-32">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <div className="mono-tag mb-4">Get in Touch</div>
        <h2 className="font-display text-4xl font-black uppercase leading-[0.9] tracking-tighter md:text-6xl">
          Ready to source
          <br />
          <span className="text-primary">at scale?</span>
        </h2>
        <p className="mx-auto mt-8 max-w-xl text-lg text-muted-foreground">
          Send us your drawings — we'll return a DFM review, capacity plan and indicative quotation within five working days.
        </p>
        <Link
          to="/contact"
          className="mt-10 inline-flex items-center gap-3 rounded-sm bg-primary px-8 py-4 font-display text-sm font-bold uppercase tracking-wider text-primary-foreground transition-all hover:shadow-[var(--shadow-glow)]"
        >
          Request a Quotation →
        </Link>
      </div>
    </section>
  );
}

function Index() {
  return (
    <div className="-mt-20">
      <Hero />
      <ProductsPreview />
      <Process />
      <Clients />
      <CTA />
    </div>
  );
}
