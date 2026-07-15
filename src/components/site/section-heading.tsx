import type { ReactNode } from "react";

export function SectionHeading({
  tag,
  title,
  accent,
  children,
  align = "left",
}: {
  tag: string;
  title: string;
  accent?: string;
  children?: ReactNode;
  align?: "left" | "center";
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <div className="mono-tag mb-4">{tag}</div>
      <h2 className="font-display text-4xl font-black uppercase leading-[0.9] tracking-tighter md:text-6xl">
        {title} {accent && <span className="text-primary">{accent}</span>}
      </h2>
      {children && <p className="mt-6 text-lg text-muted-foreground">{children}</p>}
    </div>
  );
}
