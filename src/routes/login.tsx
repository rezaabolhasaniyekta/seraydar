import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import lobbyImg from "@/assets/lobby.jpg.asset.json";
import { LogoMark } from "@/components/site/Logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const title = "ورود مشتریان | سرایدار اشتراکی تهران";
const description = "ورود مدیران ساختمان به پنل مشتریان سرایدار اشتراکی تهران.";

export const Route = createFileRoute("/login")({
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
  component: LoginPage,
});

function LoginPage() {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");

  // The customer panel is not connected yet: this page is the design only.
  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    toast.info("پنل مشتریان به‌زودی فعال می‌شود", {
      description: "تا آن زمان، برای پیگیری از صفحه تماس با ما استفاده کنید.",
    });
  }

  return (
    <section className="bg-secondary py-10 sm:py-16">
      <div className="mx-auto grid w-full max-w-5xl overflow-hidden rounded-3xl bg-card shadow-soft sm:w-[calc(100%-3rem)] lg:grid-cols-2">
        <div className="px-6 py-10 sm:px-12 sm:py-14">
          <LogoMark className="size-12" />
          <h1 className="mt-6 text-2xl font-extrabold sm:text-3xl">ورود مشتریان</h1>
          <p className="mt-3 text-sm leading-7 text-muted-foreground">
            برای مشاهده برنامه مراجعه‌ها و گزارش‌های ساختمان وارد شوید.
          </p>

          <form onSubmit={onSubmit} className="mt-8 space-y-5">
            <div className="space-y-2">
              <Label htmlFor="login-id">شماره موبایل یا نام کاربری</Label>
              <Input
                id="login-id"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                autoComplete="username"
                required
                className="h-12"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="login-password">رمز عبور</Label>
              <Input
                id="login-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                required
                dir="ltr"
                className="h-12 text-right"
              />
            </div>
            <Button type="submit" size="xl" className="w-full">
              ورود به پنل
            </Button>
          </form>

          <p className="mt-8 text-sm text-muted-foreground">
            هنوز مشتری ما نیستید؟{" "}
            <Link to="/request" className="font-semibold text-foreground hover:text-brand-strong">
              درخواست مشاوره ثبت کنید
            </Link>
          </p>
        </div>

        <div className="relative hidden lg:block">
          <img
            src={lobbyImg.url}
            alt="لابی مرتب یک ساختمان مسکونی"
            className="absolute inset-0 size-full object-cover"
          />
          <div className="absolute inset-0 bg-primary/70" />
          <div className="relative flex h-full flex-col justify-end p-12 text-primary-foreground">
            <p className="text-2xl font-bold leading-10">
              همه چیز درباره ساختمان شما،
              <br />
              در یک نگاه
            </p>
            <p className="mt-3 text-sm leading-7 text-primary-foreground/75">
              برنامه مراجعه‌ها، کارهای انجام‌شده و گزارش‌های دوره‌ای در پنل مشتریان.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
