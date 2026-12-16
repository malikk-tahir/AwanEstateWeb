import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Two-digit index label, e.g. 0 -> "01". */
export function indexLabel(index: number) {
  return String(index + 1).padStart(2, "0");
}
