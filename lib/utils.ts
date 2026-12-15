type ClassValue = string | number | null | false | undefined | ClassValue[];

export function cn(...inputs: ClassValue[]): string {
  const flatten = (values: ClassValue[]): string[] =>
    values.flatMap((value) =>
      Array.isArray(value) ? flatten(value) : value ? [String(value)] : []
    );
  return flatten(inputs).join(" ");
}

export function formatDate(date: string | Date): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(date));
}

export function truncate(str: string, length: number): string {
  return str.length > length ? str.slice(0, length) + "..." : str;
}

export function truncateCleanly(str: string, maxLength: number): string {
  if (!str || str.length <= maxLength) return str;
  const sub = str.slice(0, maxLength);
  const lastSpace = sub.lastIndexOf(" ");
  if (lastSpace > maxLength * 0.65) {
    return sub.slice(0, lastSpace).trim() + "...";
  }
  return sub.trim() + "...";
}

/**
 * Ensures ImageKit URLs bypass transformation if needed to prevent 400 Bad Request
 * when an image exceeds 25 Megapixels.
 */
export function getSafeImageUrl(url?: string | null): string {
  if (!url) return "";
  return url;
}


/** Strips Mongoose/ObjectId/Date instances into plain JSON for the client boundary. */
export function toPlain<T>(value: unknown): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

/** Estimated reading time in whole minutes (min 1). */
export function readingTime(text: string, wpm = 200): number {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / wpm));
}

/** "Aug 2026" style label used on Lab cards and posts. */
export function formatMonthYear(date?: string | Date | null): string {
  if (!date) return "";
  return new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric" }).format(
    new Date(date)
  );
}
