import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";
import { useState, type FormEvent } from "react";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { TiltCard } from "@/components/site/tilt-card";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Norden Forgeworks" },
      {
        name: "description",
        content:
          "Talk to our engineers about your next component programme. Rotterdam facility · +31 10 400 8820 · hello@nordenforgeworks.eu",
      },
    ],
  }),
  component: ContactPage,
});

const INFO = [
  { icon: MapPin, label: "Facility", value: "Waalhaven Oostzijde 22\n3087 BM Rotterdam · NL" },
  { icon: Phone, label: "Telephone", value: "+31 10 400 8820" },
  { icon: Mail, label: "Email", value: "hello@nordenforgeworks.eu" },
  { icon: Clock, label: "Hours", value: "Mon – Fri · 07:00 – 19:00 CET" },
];

function ContactPage() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    (e.target as HTMLFormElement).reset();
  };

  return (
    <div>
      <section className="relative overflow-hidden border-b border-border py-32">
        <div className="industrial-grid absolute inset-0 opacity-30" />
        <div className="relative mx-auto max-w-7xl px-6">
          <div className="mono-tag mb-6">Contact</div>
          <h1 className="font-display text-5xl font-black uppercase leading-[0.85] tracking-tighter md:text-8xl">
            Let's build <span className="text-primary">something.</span>
          </h1>
          <p className="mt-8 max-w-2xl text-lg text-muted-foreground">
            Send drawings, ask questions or book a facility visit. An engineer responds within one working day.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 lg:grid-cols-5">
          {/* Info column */}
          <div className="space-y-6 lg:col-span-2">
            {INFO.map((i, idx) => (
              <motion.div
                key={i.label}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
              >
                <TiltCard className="flex items-start gap-4 rounded-sm border border-border bg-surface p-6">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-sm bg-primary/10 text-primary">
                    <i.icon className="size-5" />
                  </div>
                  <div>
                    <div className="mono-tag mb-1 text-muted-foreground">{i.label}</div>
                    <div className="whitespace-pre-line font-display text-lg font-bold">{i.value}</div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>

          {/* Form column */}
          <motion.form
            onSubmit={onSubmit}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="rounded-sm border border-border bg-surface p-8 md:p-10 lg:col-span-3"
          >
            <div className="mono-tag mb-2">Request a Quotation</div>
            <h2 className="font-display text-3xl font-black uppercase tracking-tighter">
              Tell us <span className="text-primary">what you need.</span>
            </h2>

            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
              <Field label="Name" name="name" required />
              <Field label="Company" name="company" required />
              <Field label="Email" name="email" type="email" required />
              <Field label="Phone" name="phone" />
              <Field label="Sector" name="sector" placeholder="e.g. Automotive" className="md:col-span-2" />
            </div>

            <label className="mt-5 block">
              <span className="mono-tag mb-2 block text-muted-foreground">Project Brief</span>
              <textarea
                name="brief"
                rows={5}
                required
                placeholder="Component, materials, annual volume, timeline…"
                className="w-full rounded-sm border border-border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-primary"
              />
            </label>

            <button
              type="submit"
              className="mt-8 inline-flex w-full items-center justify-center gap-3 rounded-sm bg-primary px-8 py-4 font-display text-sm font-bold uppercase tracking-wider text-primary-foreground transition-all hover:shadow-[var(--shadow-glow)] md:w-auto"
            >
              {sent ? "Message received ✓" : "Send Enquiry →"}
            </button>

            <p className="mt-4 text-xs text-muted-foreground">
              We reply within one working day. All submissions are confidential.
            </p>
          </motion.form>
        </div>
      </section>

      {/* Map placeholder */}
      <section className="border-t border-border">
        <div className="relative h-[400px] w-full overflow-hidden bg-surface">
          <div className="industrial-grid absolute inset-0 opacity-40" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <MapPin className="mx-auto size-10 text-primary" />
              <div className="mt-4 font-display text-2xl font-black uppercase tracking-tighter">
                Rotterdam · Waalhaven
              </div>
              <div className="mono-tag mt-2 text-muted-foreground">51.8894° N · 4.4053° E</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  placeholder,
  className = "",
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
  className?: string;
}) {
  return (
    <label className={`block ${className}`}>
      <span className="mono-tag mb-2 block text-muted-foreground">{label}</span>
      <input
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-sm border border-border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-primary"
      />
    </label>
  );
}
