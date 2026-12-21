import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { MailCheck } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { toast } from "sonner";

import lobbyImg from "@/assets/lobby.jpg.asset.json";
import { LogoMark } from "@/components/site/Logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { lovable } from "@/integrations/lovable";
import { supabase } from "@/integrations/supabase/client";
import { signInSchema, signUpSchema } from "@/lib/auth.schema";
import { fieldErrors } from "@/lib/forms.schema";

const title = "ورود مشتریان | سرایدار اشتراکی تهران";
const description = "ورود و ثبت‌نام مدیران ساختمان در حساب مشتریان سرایدار اشتراکی تهران.";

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

function GoogleLogo() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" className="size-[18px] shrink-0">
      <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z" />
      <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z" />
      <path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z" />
      <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z" />
    </svg>
  );
}

function FieldError({ message }: { message: string | undefined }) {
  return message ? <p className="text-sm text-destructive">{message}</p> : null;
}

function LoginPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [confirmEmail, setConfirmEmail] = useState<string | null>(null);

  // Someone already signed in (or just back from Google) goes straight to their account.
  useEffect(() => {
    void supabase.auth.getSession().then(({ data }) => {
      if (data.session) void navigate({ to: "/account", replace: true });
    });
  }, [navigate]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (mode === "signin") {
      const parsed = signInSchema.safeParse({ email, password });
      if (!parsed.success) return setErrors(fieldErrors(parsed.error));
      setErrors({});
      setBusy(true);
      const { error } = await supabase.auth.signInWithPassword(parsed.data);
      setBusy(false);
      if (error) {
        toast.error(
          error.code === "email_not_confirmed"
            ? "ابتدا ایمیل خود را از طریق پیوند ارسال‌شده تأیید کنید."
            : "ایمیل یا رمز عبور نادرست است.",
        );
        return;
      }
      await navigate({ to: "/account", replace: true });
      return;
    }

    const parsed = signUpSchema.safeParse({ fullName, phone, email, password });
    if (!parsed.success) return setErrors(fieldErrors(parsed.error));
    setErrors({});
    setBusy(true);
    const { data, error } = await supabase.auth.signUp({
      email: parsed.data.email,
      password: parsed.data.password,
      options: {
        emailRedirectTo: `${window.location.origin}/login`,
        data: { full_name: parsed.data.fullName, phone: parsed.data.phone },
      },
    });
    setBusy(false);
    if (error) {
      toast.error(
        error.code === "weak_password"
          ? "این رمز عبور ضعیف یا لو رفته است؛ رمز دیگری انتخاب کنید."
          : "ثبت‌نام انجام نشد. لطفاً دوباره تلاش کنید.",
      );
      return;
    }
    if (data.session) {
      await navigate({ to: "/account", replace: true });
      return;
    }
    setConfirmEmail(parsed.data.email);
  }

  async function onGoogle() {
    setBusy(true);
    const result = await lovable.auth.signInWithOAuth("google", {
      redirect_uri: `${window.location.origin}/login`,
    });
    if ("redirected" in result && result.redirected) return;
    setBusy(false);
    if (result.error) {
      toast.error("ورود با گوگل انجام نشد. لطفاً دوباره تلاش کنید.");
      return;
    }
    await navigate({ to: "/account", replace: true });
  }

  const isSignUp = mode === "signup";

  return (
    <section className="bg-secondary py-10 sm:py-16">
      <div className="mx-auto grid w-full max-w-5xl overflow-hidden rounded-3xl border border-border bg-card shadow-soft sm:w-[calc(100%-3rem)] lg:grid-cols-2">
        <div className="px-6 py-10 sm:px-12 sm:py-14">
          <LogoMark className="size-12" />
          {confirmEmail ? (
            <div role="status" className="mt-8">
              <MailCheck className="size-12 text-brand-strong" />
              <h1 className="mt-4 text-2xl font-extrabold">ایمیل خود را بررسی کنید</h1>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                پیوند تأیید به <span dir="ltr">{confirmEmail}</span> فرستاده شد. پس از تأیید، با
                همین ایمیل و رمز عبور وارد شوید.
              </p>
              <Button
                variant="outline"
                className="mt-6"
                onClick={() => {
                  setConfirmEmail(null);
                  setMode("signin");
                  setPassword("");
                }}
              >
                بازگشت به ورود
              </Button>
            </div>
          ) : (
            <>
              <h1 className="mt-6 text-2xl font-extrabold sm:text-3xl">
                {isSignUp ? "ساخت حساب مشتری" : "ورود مشتریان"}
              </h1>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                {isSignUp
                  ? "برای پیگیری ساختمان‌ها و قراردادهای خود حساب بسازید."
                  : "برای مشاهده ساختمان‌ها و قراردادهای خود وارد شوید."}
              </p>

              <div className="mt-6 grid grid-cols-2 gap-1 rounded-full bg-secondary p-1 text-sm font-semibold">
                {(["signin", "signup"] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    aria-pressed={mode === m}
                    onClick={() => {
                      setMode(m);
                      setErrors({});
                    }}
                    className="cursor-pointer rounded-full px-4 py-2 text-muted-foreground transition-colors aria-pressed:bg-card aria-pressed:text-foreground aria-pressed:shadow-sm"
                  >
                    {m === "signin" ? "ورود" : "ثبت‌نام"}
                  </button>
                ))}
              </div>

              <form onSubmit={onSubmit} noValidate className="mt-6 space-y-4">
                {isSignUp ? (
                  <>
                    <div className="space-y-2">
                      <Label htmlFor="login-name">نام و نام خانوادگی</Label>
                      <Input
                        id="login-name"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        autoComplete="name"
                        maxLength={100}
                        className="h-12"
                      />
                      <FieldError message={errors["fullName"]} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="login-phone">شماره موبایل</Label>
                      <Input
                        id="login-phone"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        inputMode="tel"
                        autoComplete="tel"
                        dir="ltr"
                        placeholder="09xxxxxxxxx"
                        maxLength={20}
                        className="h-12 text-right"
                      />
                      <FieldError message={errors["phone"]} />
                    </div>
                  </>
                ) : null}
                <div className="space-y-2">
                  <Label htmlFor="login-email">ایمیل</Label>
                  <Input
                    id="login-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    autoComplete="email"
                    dir="ltr"
                    maxLength={255}
                    className="h-12 text-right"
                  />
                  <FieldError message={errors["email"]} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="login-password">رمز عبور</Label>
                  <Input
                    id="login-password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    autoComplete={isSignUp ? "new-password" : "current-password"}
                    dir="ltr"
                    maxLength={72}
                    className="h-12 text-right"
                  />
                  <FieldError message={errors["password"]} />
                </div>
                <Button type="submit" size="xl" className="w-full" disabled={busy}>
                  {isSignUp ? "ساخت حساب" : "ورود به حساب"}
                </Button>
              </form>

              <div className="my-6 flex items-center gap-3 text-xs text-muted-foreground">
                <span className="h-px flex-1 bg-border" />
                یا
                <span className="h-px flex-1 bg-border" />
              </div>

              <button
                type="button"
                onClick={onGoogle}
                disabled={busy}
                className="flex h-12 w-full cursor-pointer items-center justify-center gap-2.5 rounded-md border border-[#747775] bg-[#FFFFFF] px-3 text-sm font-medium text-[#1F1F1F] transition-opacity hover:opacity-90 disabled:opacity-60 dark:border-[#8E918F] dark:bg-[#131314] dark:text-[#E3E3E3]"
              >
                <GoogleLogo />
                ادامه با گوگل
              </button>

              <p className="mt-8 text-sm text-muted-foreground">
                هنوز مشتری ما نیستید؟{" "}
                <Link to="/request" className="font-semibold text-foreground hover:text-brand-strong">
                  درخواست مشاوره ثبت کنید
                </Link>
              </p>
            </>
          )}
        </div>

        <div className="relative hidden lg:block">
          <img
            src={lobbyImg.url}
            alt="لابی مرتب یک ساختمان مسکونی"
            className="absolute inset-0 size-full object-cover"
          />
          <div className="absolute inset-0 bg-panel/75" />
          <div className="relative flex h-full flex-col justify-end p-12 text-panel-foreground">
            <p className="text-2xl font-bold leading-10">
              همه چیز درباره ساختمان شما،
              <br />
              در یک نگاه
            </p>
            <p className="mt-3 text-sm leading-7 text-panel-foreground/75">
              ساختمان‌ها، قراردادها و پرداخت‌های شما در حساب مشتریان.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
