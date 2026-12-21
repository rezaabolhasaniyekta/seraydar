import { queryOptions } from "@tanstack/react-query";

import { getPackages } from "./packages.functions";

export const packagesQuery = queryOptions({
  queryKey: ["packages"],
  queryFn: () => getPackages(),
  staleTime: 60_000,
});
