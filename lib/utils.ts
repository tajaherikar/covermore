import { Policy } from "./types";

export function formatDate(dateStr: string): string {
  const [year, month, day] = dateStr.split("-");
  const date = new Date(Number(year), Number(month) - 1, Number(day));
  return date.toLocaleDateString("en-AU", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function getActivePoliciesSortedByStartDate(
  policies: Policy[]
): Policy[] {
  return policies
    .filter((p) => p.status === "Active")
    .sort(
      (a, b) =>
        new Date(a.policyStart).getTime() - new Date(b.policyStart).getTime()
    );
}
