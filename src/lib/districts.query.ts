import { queryOptions } from "@tanstack/react-query";

import { getDistricts } from "./districts.functions";

export const districtsQuery = queryOptions({
  queryKey: ["districts"],
  queryFn: () => getDistricts(),
  staleTime: 60_000,
});
