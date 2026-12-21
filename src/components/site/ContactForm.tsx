import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2 } from "lucide-react";
import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { submitContactMessage } from "@/lib/forms.functions";
import { contactMessageSchema, fieldErrors } from "@/lib/forms.schema";

import { Field } from "./RequestForm";

export function ContactForm() {
  const submit = useServerFn(submitContactMessage);
  const mutation = useMutation({ mutationFn: submit });

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const parsed = contactMessageSchema.safeParse({ fullName, phone, subject, message });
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
        <h3 className="mt-4 text-xl font-bold">پیام شما دریافت شد</h3>
        <p className="mt-2 max-w-sm text-sm leading-7 text-muted-foreground">
          سپاس از اینکه با ما در ارتباط هستید. پیام شما را بررسی می‌کنیم و با شما تماس می‌گیریم.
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
        <Field id="contact-name" label="نام و نام خانوادگی" error={errors["fullName"]}>
          <Input
            id="contact-name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            autoComplete="name"
            maxLength={100}
            className="h-11"
          />
        </Field>
        <Field id="contact-phone" label="شماره موبایل" error={errors["phone"]}>
          <Input
            id="contact-phone"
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
        <div className="sm:col-span-2">
          <Field id="contact-subject" label="موضوع (اختیاری)" error={errors["subject"]}>
            <Input
              id="contact-subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              maxLength={150}
              className="h-11"
            />
          </Field>
        </div>
        <div className="sm:col-span-2">
          <Field id="contact-message" label="متن پیام" error={errors["message"]}>
            <Textarea
              id="contact-message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={5}
              maxLength={2000}
            />
          </Field>
        </div>
      </div>
      {mutation.isError ? (
        <p role="alert" className="mt-4 text-sm text-destructive">
          ارسال پیام انجام نشد. لطفاً دوباره تلاش کنید.
        </p>
      ) : null}
      <Button type="submit" size="xl" className="mt-6 w-full" disabled={mutation.isPending}>
        {mutation.isPending ? "در حال ارسال…" : "ارسال پیام"}
      </Button>
    </form>
  );
}
