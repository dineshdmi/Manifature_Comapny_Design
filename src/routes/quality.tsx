import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { TiltCard } from "@/components/site/tilt-card";
import { SectionHeading } from "@/components/site/section-heading";
import qualityInspection from "@/assets/quality-inspection.jpg";

export const Route = createFileRoute("/quality")({
  head: () => ({
    meta: [
      { title: "Quality & Certifications — Norden Forgeworks" },
      {
        name: "description",
        content:
          "IATF 16949, ISO 9001, 14001 and 45001 — audited by TÜV Rheinland. 100% CMM inspection on critical dimensions.",
      },
    ],
  }),
  component: QualityPage,
});

const CERTS = [
  { code: "IATF 16949:2016", name: "Automotive Quality" },
  { code: "ISO 9001:2015", name: "Quality Management" },
  { code: "ISO 14001:2015", name: "Environmental" },
  { code: "ISO 45001:2018", name: "Occupational H&S" },
];

const PILLARS = [
  { t: "Ensuring First Time Right", d: "Robust APQP and PPAP processes to minimise iterations and eliminate waste." },
  { t: "Inline Inspection at Every Stage", d: "18 CMM stations and vision cells inspect components at every hand-off point." },
  { t: "Full Digital Traceability", d: "Every component logged end-to-end — heat number to dispatch label — for total accountability." },
  { t: "Supplier Development", d: "Quarterly supplier audits and shared quality KPIs across the entire tier chain." },
];

function QualityPage() {
  return (
    <div>
      <section className="relative overflow-hidden border-b border-border py-32">
        <div className="industrial-grid absolute inset-0 opacity-30" />
        <div className="relative mx-auto max-w-7xl px-6">
          <div className="mono-tag mb-6">Quality</div>
          <h1 className="font-display text-5xl font-black uppercase leading-[0.85] tracking-tighter md:text-8xl">
            We just do things
            <br />
            <span className="text-primary">religiously.</span>
          </h1>
          <p className="mt-8 max-w-2xl text-lg text-muted-foreground">
            Quality is not a department at Norden — it is the operating system every cell, cell leader and quotation runs on.
          </p>
        </div>
      </section>

      {/* Feature block with image */}
      <section className="py-32">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-16 px-6 lg:grid-cols-2 lg:items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="absolute -inset-4 -rotate-2 bg-primary/10" />
            <TiltCard className="relative overflow-hidden border border-border">
              <img
                src={qualityInspection}
                alt="CMM inspection"
                loading="lazy"
                width={1200}
                height={1000}
                className="aspect-[4/3] w-full object-cover"
              />
            </TiltCard>
            <div className="absolute -bottom-6 -right-6 hidden bg-primary p-6 shadow-[var(--shadow-plate)] md:block">
              <div className="font-display text-4xl font-black text-primary-foreground">100%</div>
              <div className="mono-tag text-primary-foreground/70">Inspection Rate</div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <div className="mono-tag mb-4">Uncompromising Standards</div>
            <h2 className="font-display text-4xl font-black uppercase leading-[0.9] tracking-tighter md:text-5xl">
              Metrology backed
              <br />
              by <span className="text-primary">Zeiss & Mitutoyo.</span>
            </h2>
            <p className="mt-8 text-lg leading-relaxed text-muted-foreground">
              Norden reinvests a substantial share of profit into inspection technology every year — because
              a part that cannot be measured cannot be trusted.
            </p>
            <ul className="mt-10 space-y-6">
              {PILLARS.map((p) => (
                <li key={p.t} className="flex items-start gap-4">
                  <div className="mt-1 flex size-6 shrink-0 items-center justify-center rounded-full border border-primary">
                    <div className="size-2 rounded-full bg-primary" />
                  </div>
                  <div>
                    <div className="font-display font-bold">{p.t}</div>
                    <div className="text-sm text-muted-foreground">{p.d}</div>
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      {/* Certifications */}
      <section className="border-t border-border bg-surface/40 py-32">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading tag="Global Compliance" title="Certifications" align="center">
            Audited and verified annually by TÜV Rheinland.
          </SectionHeading>
          <div className="mt-16 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
            {CERTS.map((c, i) => (
              <motion.div
                key={c.code}
                initial={{ opacity: 0, y: 30, rotateY: -15 }}
                whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                style={{ transformStyle: "preserve-3d", perspective: "1000px" }}
              >
                <TiltCard className="group flex flex-col items-center justify-center border border-border bg-surface p-8 shadow-[var(--shadow-plate)] transition-colors hover:border-primary/40">
                  <div className="mono-tag mb-3">Certified</div>
                  <div className="text-center font-display text-lg font-black tracking-tight">{c.code}</div>
                  <div className="mt-2 text-center text-xs text-muted-foreground">{c.name}</div>
                  <div className="mt-6 w-full border-t border-border pt-4 text-center">
                    <div className="font-display text-sm font-black italic text-primary">TÜV Rheinland</div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-32 text-center">
        <div className="mx-auto max-w-2xl px-6">
          <h2 className="font-display text-4xl font-black uppercase tracking-tighter md:text-5xl">
            Need our quality documentation?
          </h2>
          <Link
            to="/contact"
            className="mt-8 inline-flex items-center gap-3 rounded-sm bg-primary px-8 py-4 font-display text-sm font-bold uppercase tracking-wider text-primary-foreground hover:shadow-[var(--shadow-glow)]"
          >
            Request Certificates →
          </Link>
        </div>
      </section>
    </div>
  );
}
