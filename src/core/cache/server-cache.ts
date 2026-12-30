import { cacheLife } from "next/cache";

export interface PlatformStat {
  readonly label: string;
  readonly value: string;
}

export async function getCachedPlatformStats(): Promise<readonly PlatformStat[]> {
  "use cache";
  cacheLife("hours");

  return [
    { value: "78%+", label: "Automated Resolution Rate" },
    { value: "< 2.1s", label: "Median AI Response Time" },
    { value: "EN / BN", label: "Native Bilingual Support" },
    { value: "100%", label: "Server-Side Tenant Isolation" },
  ];
}
