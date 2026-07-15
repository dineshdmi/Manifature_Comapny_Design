import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { TiltCard } from "@/components/site/tilt-card";
import { SectionHeading } from "@/components/site/section-heading";

import prodDifferential from "@/assets/prod-differential.jpg";
import prodAluminium from "@/assets/prod-aluminium.jpg";
import prodMachined from "@/assets/prod-machined.jpg";
import prodFerrous from "@/assets/prod-ferrous.jpg";

export const Route = createFileRoute("/capabilities")({
  head: () => ({
    meta: [
      { title: "Capabilities — Norden Forgeworks" },
      {
        name: "description",
        content:
          "CNC machining, aluminium HPDC, ferrous casting and automated inspection — the full production capability of Norden Forgeworks.",
      },
    ],
  }),
  component: CapabilitiesPage,
});

const CAPABILITIES = [
  {
    img: prodMachined,
    tag: "01 // Machining",
    title: "High-Precision CNC",
    desc: "62 automated machining centres running sub-micron tolerance on hardened tool steel, aluminium and titanium.",
    specs: ["±2 µm accuracy", "5-axis DMG Mori cells", "24/7 lights-out"],
  },
  {
    img: prodAluminium,
    tag: "02 // Casting",
    title: "Aluminium HPDC",
    desc: "Four high-pressure die-casting cells from 800 to 1,600 tonnes. Structural EV parts a specialty.",
    specs: ["Up to 12 kg net", "T6/T7 heat treat", "In-line X-ray"],
  },
  {
    img: prodFerrous,
    tag: "03 // Foundry",
    title: "Ferrous Castings",
    desc: "Grey iron, ductile iron and low-alloy steel casting, from prototype up to 40 kg heavy sections.",
    specs: ["EN-GJS-500-7", "Sand & shell moulds", "Full spectrometry"],
  },
  {
    img: prodDifferential,
    tag: "04 // Assembly",
    title: "Sub-Assembly",
    desc: "Torque-controlled assembly cells with poka-yoke fixtures — differentials, housings and drivetrains shipped ready-to-fit.",
    specs: ["Traceable torque", "Laser marking", "End-of-line test"],
  },
];

const TECH = [
  { n: "62", t: "CNC Machines", d: "Multi-axis machining centres" },
  { n: "4", t: "HPDC Cells", d: "800 – 1,600 T capacity" },
  { n: "18", t: "CMM Stations", d: "Zeiss & Mitutoyo inspection" },
  { n: "100%", t: "Traceability", d: "Every SKU digitally logged" },
];

function CapabilitiesPage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border py-32">
        <div className="industrial-grid absolute inset-0 opacity-30" />
        <div className="relative mx-auto max-w-7xl px-6">
          <div className="mono-tag mb-6">Capabilities</div>
          <h1 className="font-display text-5xl font-black uppercase leading-[0.85] tracking-tighter md:text-8xl">
            Four disciplines. <span className="text-primary">One roof.</span>
          </h1>
          <p className="mt-8 max-w-2xl text-lg text-muted-foreground">
            Machining, casting, foundry and assembly — vertically integrated so we can commit to lead time, cost and quality in a single quotation.
          </p>
        </div>
      </section>

      {/* Capability cards */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl space-y-6 px-6">
          {CAPABILITIES.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
            >
              <TiltCard className="grid grid-cols-1 overflow-hidden rounded-sm border border-border bg-surface md:grid-cols-2">
                <div className={`relative aspect-[4/3] overflow-hidden md:aspect-auto ${i % 2 ? "md:order-2" : ""}`}>
                  <img
                    src={c.img}
                    alt={c.title}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                  <div className="mono-tag absolute left-6 top-6">{c.tag}</div>
                </div>
                <div className="flex flex-col justify-center p-10 md:p-14">
                  <h3 className="font-display text-3xl font-black uppercase tracking-tight md:text-4xl">
                    {c.title}
                  </h3>
                  <p className="mt-4 text-muted-foreground">{c.desc}</p>
                  <ul className="mt-8 space-y-3">
                    {c.specs.map((s) => (
                      <li key={s} className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.15em]">
                        <span className="size-2 rounded-full bg-primary" />
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Tech strip */}
      <section className="border-y border-border bg-primary py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {TECH.map((t) => (
              <div key={t.t}>
                <div className="font-display text-6xl font-black tracking-tighter text-primary-foreground">
                  {t.n}
                </div>
                <div className="mt-2 font-display text-lg font-bold uppercase tracking-tight text-primary-foreground">{t.t}</div>
                <div className="mt-1 text-sm text-primary-foreground/70">{t.d}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 text-center">
        <div className="mx-auto max-w-2xl px-6">
          <SectionHeading tag="Next Step" title="Send drawings," accent="get a plan." align="center">
            We'll return DFM notes, capacity availability and pricing within five working days.
          </SectionHeading>
          <Link
            to="/contact"
            className="mt-10 inline-flex items-center gap-3 rounded-sm bg-primary px-8 py-4 font-display text-sm font-bold uppercase tracking-wider text-primary-foreground hover:shadow-[var(--shadow-glow)]"
          >
            Start a Project →
          </Link>
        </div>
      </section>
    </div>
  );
}
