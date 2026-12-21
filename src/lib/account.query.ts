import { queryOptions } from "@tanstack/react-query";

import { supabase } from "@/integrations/supabase/client";

// Runs in the browser as the signed-in user, so row-level security returns only their own rows.
export const accountQuery = queryOptions({
  queryKey: ["account"],
  queryFn: async () => {
    const { data: auth } = await supabase.auth.getUser();
    const user = auth.user;
    if (!user) throw new Error("not signed in");

    const [profile, roles, buildings, contracts] = await Promise.all([
      supabase.from("profiles").select("full_name, phone").eq("id", user.id).maybeSingle(),
      supabase.from("user_roles").select("role").eq("user_id", user.id),
      supabase
        .from("buildings")
        .select("id, name, address, floors, units, districts(name)")
        .order("created_at", { ascending: false }),
      supabase
        .from("contracts")
        .select("id, status, monthly_price_toman, starts_on, buildings(name), packages(name)")
        .order("created_at", { ascending: false }),
    ]);
    const failed = profile.error ?? roles.error ?? buildings.error ?? contracts.error;
    if (failed) throw new Error(failed.message);

    return {
      email: user.email ?? "",
      fullName: profile.data?.full_name ?? "",
      phone: profile.data?.phone ?? "",
      roles: (roles.data ?? []).map((r) => r.role),
      buildings: (buildings.data ?? []).map((b) => ({
        id: b.id,
        name: b.name,
        address: b.address,
        floors: b.floors,
        units: b.units,
        district: b.districts?.name ?? "",
      })),
      contracts: (contracts.data ?? []).map((c) => ({
        id: c.id,
        status: c.status,
        monthlyPriceToman: Number(c.monthly_price_toman),
        startsOn: c.starts_on,
        building: c.buildings?.name ?? "",
        packageName: c.packages?.name ?? "",
      })),
    };
  },
});
