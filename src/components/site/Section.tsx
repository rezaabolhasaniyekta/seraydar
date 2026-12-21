import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("mx-auto w-full max-w-6xl px-4 sm:px-6", className)}>{children}</div>;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  tone = "light",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "center" | "start";
  tone?: "light" | "dark";
}) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center")}>
      {eyebrow ? (
        <p
          className={cn(
            "text-sm font-semibold",
            tone === "dark" ? "text-brand" : "text-brand-strong",
          )}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2 className="mt-2 text-2xl font-bold sm:text-3xl">{title}</h2>
      {description ? (
        <p
          className={cn(
            "mt-4 text-base leading-8",
            tone === "dark" ? "text-primary-foreground/70" : "text-muted-foreground",
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <section className="border-b border-border bg-secondary">
      <Container className="py-14 sm:py-20">
        <p className="text-sm font-semibold text-brand-strong">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl text-3xl font-extrabold sm:text-4xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">
          {description}
        </p>
      </Container>
    </section>
  );
}
