export function formatDate(dateISO: string): string {
  const date = new Date(dateISO);

  return date.toLocaleDateString("en-IN", {
    weekday: "long",
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}
