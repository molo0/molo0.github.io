import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: Date) {
  return Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric"
  }).format(date);
}

export function readingTime(html: string) {
  const textOnly = html.replace(/<[^>]+>/g, "");
  const wordCount = textOnly.split(/\s+/).length;
  const readingTimeMinutes = ((wordCount / 200) + 1).toFixed();
  return `${readingTimeMinutes} min read`;
}

function formatYearMonth(date: Date | string): string {
  if (typeof date === "string") {
    return date.replace("-", ".");
  }

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  return `${year}.${month}`;
}

export function dateRange(startDate: Date | string, endDate?: Date | string): string {
  const start = formatYearMonth(startDate);

  if (!endDate) return start;
  if (endDate === "Current") return `${start} - ${endDate}`;

  return `${start} - ${formatYearMonth(endDate)}`;
}
