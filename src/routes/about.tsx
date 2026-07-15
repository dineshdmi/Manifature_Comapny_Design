import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { TiltCard } from "@/components/site/tilt-card";
import { SectionHeading } from "@/components/site/section-heading";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Norden Forgeworks" },
      {
        name: "description",
        content:
          "Founded in Rotterdam in 1998, Norden Forgeworks delivers precision components to Europe's most demanding OEMs across automotive, energy and industrial sectors.",
      },
      { property: "og:title", content: "About — Norden Forgeworks" },
      { property: "og:description", content: "28 years of precision manufacturing from Rotterdam." },
    ],
  }),
  component: AboutPage,
});

const MILESTONES = [
  { y: "1998", t: "Founded in Rotterdam", d: "Norden Forgeworks B.V. opens its first machining cell in the Waalhaven port district." },
  { y: "2004", t: "IATF Certification", d: "Automotive quality accreditation unlocks OEM Tier-1 contracts across the EU." },
  { y: "2011", t: "HPDC Facility", d: "Aluminium high-pressure die-casting hall commissioned — 1,600 T machines online." },
  { y: "2017", t: "Full Automation", d: "Robotic loading across every machining cell; 24/7 lights-out production begins." },
  { y: "2022", t: "Digital Twin", d: "End-to-end digital traceability launches — every SKU logged from casting to dispatch." },
  { y: "2026", t: "4.2M Parts/mo", d: "Peak production reached — 280+ active SKUs shipping to 14 countries." },
];

const VALUES = [
  { n: "01", t: "Engineering First", d: "Every quotation is reviewed by a design engineer, never a salesperson." },
  { n: "02", t: "Zero Defect Culture", d: "PPAP-driven processes and 100% inline inspection on critical dimensions." },
  { n: "03", t: "Transparent Partnership", d: "Live production dashboards shared with strategic customers." },
];

function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border py-32">
        <div className="industrial-grid absolute inset-0 opacity-30" />
        <div className="relative mx-auto max-w-7xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-4xl"
          >
            <div className="mono-tag mb-6">About Us</div>
            <h1 className="font-display text-5xl font-black uppercase leading-[0.85] tracking-tighter md:text-8xl">
              Precision, <span className="text-primary">measured</span> in decades.
            </h1>
            <p className="mt-10 max-w-2xl text-lg text-muted-foreground md:text-xl">
              For twenty-eight years Norden Forgeworks has forged, cast and machined components
              for the European engineers who cannot afford a single failure — from EV drivetrains
              to offshore wind gearboxes.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats strip */}
      <section className="border-b border-border bg-surface/40">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-border md:grid-cols-4">
          {[
            { k: "4.2M", l: "Parts / month" },
            { k: "280+", l: "Active SKUs" },
            { k: "14", l: "Countries served" },
            { k: "28y", l: "In production" },
          ].map((s) => (
            <div key={s.l} className="p-8 md:p-12">
              <div className="font-display text-4xl font-black tracking-tighter md:text-6xl">{s.k}</div>
              <div className="mono-tag mt-2 text-muted-foreground">{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="py-32">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading tag="Our Principles" title="What we" accent="stand for.">
            Three commitments that shape every quotation, every batch, every shipment leaving Rotterdam.
          </SectionHeading>
          <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
            {VALUES.map((v, i) => (
              <motion.div
                key={v.n}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <TiltCard className="h-full rounded-sm border border-border bg-surface p-8">
                  <div className="mono-tag mb-6">{v.n}</div>
                  <h3 className="font-display text-2xl font-black uppercase tracking-tight">{v.t}</h3>
                  <p className="mt-4 text-muted-foreground">{v.d}</p>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="border-t border-border bg-surface/40 py-32">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading tag="Milestones" title="A quarter century" accent="of iteration." />
          <div className="mt-16 grid gap-px bg-border md:grid-cols-2">
            {MILESTONES.map((m, i) => (
              <motion.div
                key={m.y}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="group relative bg-background p-8 md:p-12"
              >
                <div className="flex items-baseline gap-6">
                  <span className="font-display text-5xl font-black text-primary md:text-6xl">{m.y}</span>
                  <div>
                    <h4 className="font-display text-xl font-bold uppercase tracking-tight">{m.t}</h4>
                    <p className="mt-2 text-sm text-muted-foreground">{m.d}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="font-display text-4xl font-black uppercase tracking-tighter md:text-5xl">
            Want to visit the facility?
          </h2>
          <Link
            to="/contact"
            className="mt-8 inline-flex items-center gap-3 rounded-sm bg-primary px-8 py-4 font-display text-sm font-bold uppercase tracking-wider text-primary-foreground hover:shadow-[var(--shadow-glow)]"
          >
            Schedule a Tour →
          </Link>
        </div>
      </section>
    </div>
  );
}
