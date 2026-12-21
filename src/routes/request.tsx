import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { Check } from "lucide-react";

import { RequestForm } from "@/components/site/RequestForm";
import { RouteError, RouteNotFound } from "@/components/site/RouteStates";
import { Container } from "@/components/site/Section";
import { districtsQuery } from "@/lib/districts.query";
import { packagesQuery } from "@/lib/packages.query";

const title = "درخواست مشاوره | سرایدار اشتراکی تهران";
const description =
  "فرم درخواست مشاوره سرایداری اشتراکی را پر کنید تا برای بررسی نیازهای ساختمان با شما تماس بگیریم.";

export const Route = createFileRoute("/request")({
  validateSearch: (search): { package?: string } => {
    const value = search["package"];
    return typeof value === "string" && value.length <= 50 ? { package: value } : {};
  },
  loader: ({ context }) =>
    Promise.all([
      context.queryClient.ensureQueryData(packagesQuery),
      context.queryClient.ensureQueryData(districtsQuery),
    ]),
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: RequestPage,
  errorComponent: RouteError,
  notFoundComponent: RouteNotFound,
});

const points = [
  "بررسی نیازهای ساختمان شما",
  "پیشنهاد بسته متناسب با تعداد واحدها",
  "تنظیم برنامه مراجعه با هماهنگی مدیر ساختمان",
];

function RequestPage() {
  const { data: packages } = useSuspenseQuery(packagesQuery);
  const { data: districts } = useSuspenseQuery(districtsQuery);
  const search = Route.useSearch();

  return (
    <section className="bg-secondary py-14 sm:py-20">
      <Container className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
        <div className="lg:sticky lg:top-28">
          <p className="text-sm font-semibold text-brand-strong">درخواست مشاوره</p>
          <h1 className="mt-3 text-3xl font-extrabold sm:text-4xl">
            برای ساختمان خود مشاوره بگیرید
          </h1>
          <p className="mt-5 leading-8 text-muted-foreground">
            مشخصات ساختمان را وارد کنید. کارشناسان ما برای هماهنگی با شما تماس می‌گیرند.
          </p>
          <ul className="mt-8 space-y-4">
            {points.map((p) => (
              <li key={p} className="flex items-center gap-3 font-medium">
                <span className="grid size-6 shrink-0 place-items-center rounded-full bg-brand text-brand-foreground">
                  <Check className="size-3.5" strokeWidth={3} />
                </span>
                {p}
              </li>
            ))}
          </ul>
        </div>
        {search.package ? (
          <RequestForm
            key={search.package}
            packages={packages}
            districts={districts}
            defaultPackage={search.package}
          />
        ) : (
          <RequestForm packages={packages} districts={districts} />
        )}
      </Container>
    </section>
  );
}
