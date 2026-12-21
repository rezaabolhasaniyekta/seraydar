import { createServerFn } from "@tanstack/react-start";

import { supabase } from "@/integrations/supabase/client";

// Districts live in the database so the owner can add or pause one without a code change.
export const getDistricts = createServerFn({ method: "GET" }).handler(
  async (): Promise<string[]> => {
    const { data, error } = await supabase
      .from("districts")
      .select("name")
      .eq("is_active", true)
      .order("sort_order", { ascending: true })
      .order("name", { ascending: true });
    if (error) {
      console.error("districts read failed:", error.message);
      return [];
    }
    return data.map((row) => row.name);
  },
);
