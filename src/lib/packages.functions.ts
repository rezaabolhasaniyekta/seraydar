import { createServerFn } from "@tanstack/react-start";

import { supabase } from "@/integrations/supabase/client";

export type ServicePackage = {
  slug: string;
  name: string;
  tagline: string;
  priceToman: number;
  priceNote: string;
  features: string[];
  isFeatured: boolean;
};

// Packages and prices live in the database so the owner can edit them without a code change.
export const getPackages = createServerFn({ method: "GET" }).handler(
  async (): Promise<ServicePackage[]> => {
    const { data, error } = await supabase
      .from("packages")
      .select("slug, name, tagline, price_toman, price_note, features, is_featured")
      .eq("is_active", true)
      .order("sort_order", { ascending: true });
    if (error) {
      console.error("packages read failed:", error.message);
      return [];
    }
    return data.map((row) => ({
      slug: row.slug,
      name: row.name,
      tagline: row.tagline,
      priceToman: Number(row.price_toman),
      priceNote: row.price_note,
      features: row.features,
      isFeatured: row.is_featured,
    }));
  },
);
