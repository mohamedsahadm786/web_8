import type { Faq } from '@/types';

export const faqs: Faq[] = [
  {
    q: 'What exactly does ALLUVI sell?',
    a: 'ALLUVI supplies high-purity research peptides and compounds intended strictly for in-vitro laboratory research and development. Our products are reference materials — not drugs, supplements or products for human or animal consumption.',
  },
  {
    q: 'How do you verify purity?',
    a: 'Every lot is analysed by reverse-phase HPLC and confirmed by mass spectrometry before release. Each order ships with a batch-specific certificate of analysis stating purity, identity and the test date.',
  },
  {
    q: 'How fast is delivery in the UAE?',
    a: 'Orders confirmed before our daily cut-off are dispatched same-day. We deliver across all seven emirates, with most addresses reached within 24–48 hours. Cold-chain handling is used wherever a compound requires it.',
  },
  {
    q: 'How should compounds be stored?',
    a: 'Lyophilised peptides should be kept desiccated at −20°C, protected from light. Once reconstituted, store at 2–8°C and use within the window stated on the certificate of analysis. Storage guidance ships with every vial.',
  },
  {
    q: 'How do I place a research order?',
    a: 'Add items to your cart and check out — your order is sent to our team over WhatsApp, where we confirm availability, current purity data and dispatch. You can also enquire about any single product directly from its page.',
  },
];

/** Per-product FAQ generator used on each product page. */
export function productFaqs(name: string): Faq[] {
  return [
    {
      q: `Is ${name} third-party tested?`,
      a: `Yes. Every lot of ${name} is verified by HPLC and mass spectrometry, and ships with a batch-specific certificate of analysis you can match against your own results.`,
    },
    {
      q: `How is ${name} shipped and stored?`,
      a: `${name} is supplied as a lyophilised powder, sealed under inert atmosphere. Keep it desiccated at −20°C until use. We dispatch same-day across the UAE with cold-chain handling where required.`,
    },
    {
      q: `Can I use ${name} for personal use?`,
      a: `No. ${name} is a reference material for in-vitro laboratory research only. It is not a drug or supplement and is not intended for human or veterinary consumption.`,
    },
    {
      q: `What if I need a different quantity?`,
      a: `Contact us over WhatsApp from this page. We can advise on larger vials, bulk lots and current availability for ${name}.`,
    },
  ];
}
