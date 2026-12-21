import { useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Building2, FileText, LogOut } from "lucide-react";

import { RouteError, RouteNotFound } from "@/components/site/RouteStates";
import { Container } from "@/components/site/Section";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { accountQuery } from "@/lib/account.query";
import { formatToman, toFa } from "@/lib/format";

export const Route = createFileRoute("/_authenticated/account")({
  loader: ({ context }) => context.queryClient.ensureQueryData(accountQuery),
  head: () => ({
    meta: [
      { title: "حساب من | سرایدار اشتراکی تهران" },
      { name: "description", content: "ساختمان‌ها و قراردادهای شما در سرایدار اشتراکی تهران." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AccountPage,
  errorComponent: RouteError,
  notFoundComponent: RouteNotFound,
});

const roleLabels: Record<string, string> = {
  customer: "مشتری",
  admin: "مدیر",
  visitor: "ویزیتور",
};

const contractStatusLabels: Record<string, string> = {
  draft: "پیش‌نویس",
  pending: "در انتظار تأیید",
  approved: "تأییدشده",
  cancelled: "لغوشده",
  ended: "پایان‌یافته",
};

function AccountPage() {
  const { data } = useSuspenseQuery(accountQuery);
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  async function signOut() {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    await navigate({ to: "/login", replace: true });
  }

  return (
    <section className="bg-secondary py-12 sm:py-16">
      <Container className="space-y-6">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 rounded-3xl border border-border bg-card p-6 sm:p-8">
          <div className="min-w-0">
            <p className="text-sm font-semibold text-brand-strong">حساب من</p>
            <h1 className="mt-2 truncate text-2xl font-extrabold">
              {data.fullName || "خوش آمدید"}
            </h1>
            <p className="mt-2 truncate text-sm text-muted-foreground" dir="ltr">
              {data.email}
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {data.roles.map((role) => (
                <li
                  key={role}
                  className="rounded-full bg-brand-soft px-3 py-1 text-xs font-medium text-brand-strong"
                >
                  {roleLabels[role] ?? role}
                </li>
              ))}
            </ul>
          </div>
          <Button variant="outline" onClick={signOut} className="shrink-0">
            <LogOut />
            خروج
          </Button>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-border bg-card p-6 sm:p-8">
            <h2 className="flex items-center gap-2 text-lg font-bold">
              <Building2 className="size-5 text-brand-strong" />
              ساختمان‌های من
            </h2>
            {data.buildings.length === 0 ? (
              <p className="mt-4 text-sm leading-7 text-muted-foreground">
                هنوز ساختمانی برای شما ثبت نشده است. پس از عقد قرارداد، ساختمان شما اینجا نمایش داده
                می‌شود.
              </p>
            ) : (
              <ul className="mt-4 divide-y divide-border">
                {data.buildings.map((b) => (
                  <li key={b.id} className="py-4">
                    <p className="font-semibold">{b.name}</p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {[b.district, b.address].filter(Boolean).join(" — ")}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {b.floors ? `${toFa(b.floors)} طبقه` : ""}
                      {b.floors && b.units ? "، " : ""}
                      {b.units ? `${toFa(b.units)} واحد` : ""}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="rounded-3xl border border-border bg-card p-6 sm:p-8">
            <h2 className="flex items-center gap-2 text-lg font-bold">
              <FileText className="size-5 text-brand-strong" />
              قراردادهای من
            </h2>
            {data.contracts.length === 0 ? (
              <p className="mt-4 text-sm leading-7 text-muted-foreground">
                هنوز قراردادی ثبت نشده است.{" "}
                <Link to="/request" className="font-semibold text-foreground hover:text-brand-strong">
                  درخواست مشاوره ثبت کنید
                </Link>
              </p>
            ) : (
              <ul className="mt-4 divide-y divide-border">
                {data.contracts.map((c) => (
                  <li key={c.id} className="py-4">
                    <div className="flex items-center justify-between gap-3">
                      <p className="min-w-0 truncate font-semibold">{c.building}</p>
                      <span className="shrink-0 rounded-full bg-secondary px-3 py-1 text-xs font-medium">
                        {contractStatusLabels[c.status] ?? c.status}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {c.packageName} — ماهانه {formatToman(c.monthlyPriceToman)} تومان
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
