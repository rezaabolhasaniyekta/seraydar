import { createServerFn } from "@tanstack/react-start";

import { supabase } from "@/integrations/supabase/client";

import { contactMessageSchema, serviceRequestSchema } from "./forms.schema";

// Visitors may only insert into these tables (no read access), so inserts never ask for the row back.
export const submitServiceRequest = createServerFn({ method: "POST" })
  .inputValidator((d) => serviceRequestSchema.parse(d))
  .handler(async ({ data }) => {
    // Link the request to its district when the chosen name is one we serve.
    const { data: districtRow } = data.district
      ? await supabase.from("districts").select("id").eq("name", data.district).maybeSingle()
      : { data: null };
    const { error } = await supabase.from("service_requests").insert({
      full_name: data.fullName,
      phone: data.phone,
      district: data.district,
      district_id: districtRow?.id ?? null,
      units: data.units,
      package_slug: data.packageSlug,
      message: data.message,
    });
    if (error) {
      console.error("service_requests insert failed:", error.message);
      throw new Error("ثبت درخواست انجام نشد. لطفاً دوباره تلاش کنید.");
    }
    return { ok: true as const };
  });

export const submitContactMessage = createServerFn({ method: "POST" })
  .inputValidator((d) => contactMessageSchema.parse(d))
  .handler(async ({ data }) => {
    const { error } = await supabase.from("contact_messages").insert({
      full_name: data.fullName,
      phone: data.phone,
      subject: data.subject,
      message: data.message,
    });
    if (error) {
      console.error("contact_messages insert failed:", error.message);
      throw new Error("ارسال پیام انجام نشد. لطفاً دوباره تلاش کنید.");
    }
    return { ok: true as const };
  });
