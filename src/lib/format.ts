import { BRAND } from './constants';
import type { CartLine } from '@/types';

/** Format an AED price. null => "Enquire". */
export function price(value: number | null): string {
  if (value == null) return 'Enquire';
  return `AED ${value.toLocaleString('en-AE')}`;
}

/** Build a wa.me deep link with a prefilled message. */
export function whatsappLink(message: string): string {
  return `https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(message)}`;
}

/** WhatsApp checkout link for a full cart. */
export function cartCheckoutLink(lines: CartLine[]): string {
  const items = lines
    .map(
      (l) =>
        `• ${l.name} (${l.badge}) ×${l.qty} — ${price(
          l.price == null ? null : l.price * l.qty,
        )}`,
    )
    .join('\n');
  const total = lines.reduce((s, l) => s + (l.price ?? 0) * l.qty, 0);
  const msg = `Hello ALLUVI, I'd like to place a research order:\n\n${items}\n\nEstimated total: ${price(
    total,
  )}\n\nPlease confirm availability and dispatch.`;
  return whatsappLink(msg);
}

/** WhatsApp enquiry link for a single product. */
export function productEnquiryLink(name: string): string {
  return whatsappLink(
    `Hello ALLUVI, I'd like more information about "${name}". Could you share purity data and availability?`,
  );
}
