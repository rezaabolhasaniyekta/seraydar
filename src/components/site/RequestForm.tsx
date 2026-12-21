import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2 } from "lucide-react";
import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { submitServiceRequest } from "@/lib/forms.functions";
import { fieldErrors, normalizeMobile, serviceRequestSchema } from "@/lib/forms.schema";
import type { ServicePackage } from "@/lib/packages.functions";
import { districts } from "@/lib/site";

const NO_PACKAGE = "none";

export function RequestForm({
  packages,
  defaultPackage,
}: {
  packages: ServicePackage[];
  defaultPackage?: string;
}) {
  const submit = useServerFn(submitServiceRequest);
  const mutation = useMutation({ mutationFn: submit });

  const initialPackage =
    defaultPackage && packages.some((p) => p.slug === defaultPackage) ? defaultPackage : NO_PACKAGE;

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [district, setDistrict] = useState("");
  const [units, setUnits] = useState("");
  const [packageSlug, setPackageSlug] = useState(initialPackage);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const unitsText = normalizeMobile(units);
    const parsed = serviceRequestSchema.safeParse({
      fullName,
      phone,
      district,
      units: unitsText === "" ? null : Number(unitsText),
      packageSlug: packageSlug === NO_PACKAGE ? null : packageSlug,
      message,
    });
    if (!parsed.success) {
      setErrors(fieldErrors(parsed.error));
      return;
    }
    setErrors({});
    mutation.mutate({ data: parsed.data });
  }

  if (mutation.isSuccess) {
    return (
      <div
        role="status"
        className="flex flex-col items-center rounded-3xl border border-border bg-card p-10 text-center"
      >
        <CheckCircle2 className="size-12 text-brand-strong" />
        <h3 className="mt-4 text-xl font-bold">درخواست شما ثبت شد</h3>
        <p className="mt-2 max-w-sm text-sm leading-7 text-muted-foreground">
          از اعتماد شما سپاسگزاریم. کارشناسان ما برای هماهنگی مشاوره با شما تماس می‌گیرند.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="rounded-3xl border border-border bg-card p-6 shadow-soft sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="req-name" label="نام و نام خانوادگی" error={errors["fullName"]}>
          <Input
            id="req-name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            autoComplete="name"
            maxLength={100}
            className="h-11"
          />
        </Field>
        <Field id="req-phone" label="شماره موبایل" error={errors["phone"]}>
          <Input
            id="req-phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            inputMode="tel"
            autoComplete="tel"
            dir="ltr"
            placeholder="09xxxxxxxxx"
            maxLength={20}
            className="h-11 text-right"
          />
        </Field>
        <Field id="req-district" label="محله ساختمان" error={errors["district"]}>
          <Select dir="rtl" value={district} onValueChange={setDistrict}>
            <SelectTrigger id="req-district" className="h-11 w-full">
              <SelectValue placeholder="انتخاب کنید" />
            </SelectTrigger>
            <SelectContent>
              {districts.map((d) => (
                <SelectItem key={d} value={d}>
                  {d}
                </SelectItem>
              ))}
              <SelectItem value="سایر محله‌ها">سایر محله‌ها</SelectItem>
            </SelectContent>
          </Select>
        </Field>
        <Field id="req-units" label="تعداد واحدها" error={errors["units"]}>
          <Input
            id="req-units"
            value={units}
            onChange={(e) => setUnits(e.target.value)}
            inputMode="numeric"
            dir="ltr"
            maxLength={4}
            className="h-11 text-right"
          />
        </Field>
        <div className="sm:col-span-2">
          <Field id="req-package" label="بسته مورد نظر" error={errors["packageSlug"]}>
            <Select dir="rtl" value={packageSlug} onValueChange={setPackageSlug}>
              <SelectTrigger id="req-package" className="h-11 w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={NO_PACKAGE}>هنوز انتخاب نکرده‌ام</SelectItem>
                {packages.map((p) => (
                  <SelectItem key={p.slug} value={p.slug}>
                    {p.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>
        </div>
        <div className="sm:col-span-2">
          <Field id="req-message" label="توضیحات (اختیاری)" error={errors["message"]}>
            <Textarea
              id="req-message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={4}
              maxLength={1000}
            />
          </Field>
        </div>
      </div>
      {mutation.isError ? (
        <p role="alert" className="mt-4 text-sm text-destructive">
          ثبت درخواست انجام نشد. لطفاً دوباره تلاش کنید.
        </p>
      ) : null}
      <Button type="submit" size="xl" className="mt-6 w-full" disabled={mutation.isPending}>
        {mutation.isPending ? "در حال ثبت…" : "ثبت درخواست مشاوره"}
      </Button>
    </form>
  );
}

export function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error: string | undefined;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      {children}
      {error ? (
        <p role="alert" className="text-xs text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}
