import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { Car, Wind, Cog, Zap, Factory, Ship } from "lucide-react";
import { TiltCard } from "@/components/site/tilt-card";
import { SectionHeading } from "@/components/site/section-heading";

export const Route = createFileRoute("/industries")({
  head: () => ({
    meta: [
      { title: "Industries — Norden Forgeworks" },
      {
        name: "description",
        content:
          "Automotive, energy, industrial machinery, marine and rail — the sectors we build for.",
      },
    ],
  }),
  component: IndustriesPage,
});

const INDUSTRIES = [
  { icon: Car, name: "Automotive", d: "EV drivetrains, differential housings and structural HPDC for European OEMs and Tier-1 suppliers.", share: "42%" },
  { icon: Wind, name: "Wind Energy", d: "Gearbox housings and hub components for onshore and offshore turbine platforms.", share: "18%" },
  { icon: Cog, name: "Industrial Machinery", d: "Pump bodies, valves and gearbox castings for capital equipment manufacturers.", share: "14%" },
  { icon: Zap, name: "Power & Grid", d: "Precision castings for switchgear, transformers and high-voltage infrastructure.", share: "11%" },
  { icon: Factory, name: "Heavy Equipment", d: "Machined weldments and hydraulic housings for off-highway and construction OEMs.", share: "9%" },
  { icon: Ship, name: "Marine & Offshore", d: "Corrosion-resistant machined and cast components for maritime propulsion systems.", share: "6%" },
];

function IndustriesPage() {
  return (
    <div>
      <section className="relative overflow-hidden border-b border-border py-32">
        <div className="industrial-grid absolute inset-0 opacity-30" />
        <div className="relative mx-auto max-w-7xl px-6">
          <div className="mono-tag mb-6">Industries</div>
          <h1 className="font-display text-5xl font-black uppercase leading-[0.85] tracking-tighter md:text-8xl">
            Six sectors. <span className="text-primary">One standard.</span>
          </h1>
          <p className="mt-8 max-w-2xl text-lg text-muted-foreground">
            We supply components to some of Europe's most demanding OEMs — where a single failure carries multi-million-euro consequences.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {INDUSTRIES.map((ind, i) => (
              <motion.div
                key={ind.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
              >
                <TiltCard className="group flex h-full flex-col rounded-sm border border-border bg-surface p-8">
                  <div className="mb-6 flex items-center justify-between">
                    <div className="flex size-14 items-center justify-center rounded-sm bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                      <ind.icon className="size-6" />
                    </div>
                    <div className="text-right">
                      <div className="mono-tag text-muted-foreground">Revenue share</div>
                      <div className="font-display text-2xl font-black tracking-tighter">{ind.share}</div>
                    </div>
                  </div>
                  <h3 className="font-display text-2xl font-black uppercase tracking-tight">{ind.name}</h3>
                  <p className="mt-3 flex-1 text-sm text-muted-foreground">{ind.d}</p>
                  <div className="mt-6 h-0.5 w-full overflow-hidden bg-border">
                    <div className="h-full bg-primary transition-all duration-700" style={{ width: ind.share }} />
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-surface/40 py-32">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading tag="Case Studies" title="Selected" accent="engagements.">
            A representative sample of programmes currently in production.
          </SectionHeading>
          <div className="mt-16 space-y-4">
            {[
              { c: "Aurelia Motors", p: "EV rear-axle housing family — 120,000 units/year, 8 variants.", y: "Since 2021" },
              { c: "Helven Energy", p: "Offshore turbine gearbox planet carriers — machined to ISO 6336-6.", y: "Since 2019" },
              { c: "Kronos Drives", p: "Industrial worm-gear housings — HPDC + finish machining, 40k units/year.", y: "Since 2016" },
              { c: "Nilssen Aero", p: "Ground-support equipment brackets — full traceability with AS9100 alignment.", y: "Since 2023" },
            ].map((cs, i) => (
              <motion.div
                key={cs.c}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group flex flex-col justify-between gap-4 border-b border-border py-6 md:flex-row md:items-center"
              >
                <div>
                  <div className="font-display text-xl font-black uppercase tracking-tight transition-colors group-hover:text-primary">
                    {cs.c}
                  </div>
                  <div className="mt-1 text-sm text-muted-foreground">{cs.p}</div>
                </div>
                <div className="mono-tag text-muted-foreground">{cs.y}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-32 text-center">
        <div className="mx-auto max-w-2xl px-6">
          <h2 className="font-display text-4xl font-black uppercase tracking-tighter md:text-5xl">
            Building for your sector?
          </h2>
          <p className="mt-6 text-muted-foreground">Talk to an engineer, not a form.</p>
          <Link
            to="/contact"
            className="mt-8 inline-flex items-center gap-3 rounded-sm bg-primary px-8 py-4 font-display text-sm font-bold uppercase tracking-wider text-primary-foreground hover:shadow-[var(--shadow-glow)]"
          >
            Contact Engineering →
          </Link>
        </div>
      </section>
    </div>
  );
}
