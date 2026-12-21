import { Link } from "@tanstack/react-router";
import { Check } from "lucide-react";

import { Button } from "@/components/ui/button";
import { formatToman } from "@/lib/format";
import type { ServicePackage } from "@/lib/packages.functions";
import { cn } from "@/lib/utils";

export function PackageCards({ packages }: { packages: ServicePackage[] }) {
  if (packages.length === 0) {
    return (
      <p className="rounded-2xl border border-border bg-card p-8 text-center text-muted-foreground">
        اطلاعات بسته‌ها در حال حاضر در دسترس نیست. برای اطلاع از قیمت‌ها با ما تماس بگیرید.
      </p>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-3 lg:items-stretch">
      {packages.map((pkg) => (
        <article
          key={pkg.slug}
          className={cn(
            "relative flex flex-col rounded-3xl border p-7 sm:p-8",
            pkg.isFeatured
              ? "border-primary bg-primary text-primary-foreground shadow-soft lg:-my-3"
              : "border-border bg-card",
          )}
        >
          {pkg.isFeatured ? (
            <span className="absolute -top-3 right-7 rounded-full bg-brand px-4 py-1 text-xs font-bold text-brand-foreground">
              پرطرفدارترین
            </span>
          ) : null}
          <h3 className="text-xl font-bold">{pkg.name}</h3>
          <p
            className={cn(
              "mt-2 text-sm",
              pkg.isFeatured ? "text-primary-foreground/70" : "text-muted-foreground",
            )}
          >
            {pkg.tagline}
          </p>
          <p className="mt-6 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold tracking-tight">
              {formatToman(pkg.priceToman)}
            </span>
            <span className="text-sm font-medium">تومان</span>
          </p>
          <p
            className={cn(
              "mt-1 text-xs",
              pkg.isFeatured ? "text-primary-foreground/60" : "text-muted-foreground",
            )}
          >
            {pkg.priceNote}
          </p>
          <ul className="mt-7 flex-1 space-y-3 text-sm">
            {pkg.features.map((feature) => (
              <li key={feature} className="flex items-start gap-3">
                <span
                  className={cn(
                    "mt-1 grid size-5 shrink-0 place-items-center rounded-full",
                    pkg.isFeatured ? "bg-brand text-brand-foreground" : "bg-brand-soft text-brand-strong",
                  )}
                >
                  <Check className="size-3" strokeWidth={3} />
                </span>
                <span className="leading-7">{feature}</span>
              </li>
            ))}
          </ul>
          <Button
            asChild
            size="xl"
            variant={pkg.isFeatured ? "brand" : "default"}
            className="mt-8 w-full"
          >
            <Link to="/request" search={{ package: pkg.slug }} aria-label={`انتخاب ${pkg.name}`}>
              انتخاب این بسته
            </Link>
          </Button>
        </article>
      ))}
    </div>
  );
}
