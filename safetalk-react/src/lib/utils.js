import { clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs) {
  return twMerge(clsx(inputs))
}

export function formatPercent(value) {
  const pct = Math.round((value || 0) * 100)
  return `${pct}%`
}

export function formatDate(timestamp) {
  return new Date(timestamp).toLocaleString()
}

