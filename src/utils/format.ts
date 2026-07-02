import type {Locale} from '@types/domain';

/** Formats a price (in cents) for display. */
export function formatPrice(
  priceCents: number,
  currency: string,
  locale: Locale = 'en',
): string {
  const localeTag = {en: 'en-GB', es: 'es-ES', de: 'de-DE'}[locale];
  try {
    return new Intl.NumberFormat(localeTag, {
      style: 'currency',
      currency,
    }).format(priceCents / 100);
  } catch {
    return `${(priceCents / 100).toFixed(2)} ${currency}`;
  }
}

/** Returns a relative "time ago" label for a given ISO timestamp. */
export function timeAgo(iso: string, now: Date = new Date()): string {
  const diffMs = now.getTime() - new Date(iso).getTime();
  const minutes = Math.floor(diffMs / 60000);
  if (minutes < 1) {
    return 'now';
  }
  if (minutes < 60) {
    return `${minutes}m`;
  }
  const hours = Math.floor(minutes / 60);
  if (hours < 24) {
    return `${hours}h`;
  }
  return `${Math.floor(hours / 24)}d`;
}

/** Clamps a number between min and max. */
export function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}
