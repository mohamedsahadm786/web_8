export const BRAND = {
  name: 'ALLUVI',
  tagline: 'Precision Research Peptides',
  /** one-line positioning */
  promise:
    'High-purity research compounds — engineered, verified and dispatched across the UAE.',
  // --- editable placeholder contact details -----------------------------
  email: 'hello@alluvi.com',
  phone: '+971 50 000 0000',
  whatsapp: '971500000000', // digits only, used to build wa.me links
  address: 'Dubai Science Park, Dubai, United Arab Emirates',
  hours: 'Sun–Fri · 09:00–18:00 GST',
  social: {
    instagram: 'https://instagram.com',
    x: 'https://x.com',
    linkedin: 'https://linkedin.com',
    telegram: 'https://telegram.org',
  },
};

export const NAV = [
  { label: 'Home', to: '/' },
  { label: 'Catalogue', to: '/shop' },
  { label: 'Why ALLUVI', to: '/#why' },
  { label: 'FAQ', to: '/#faq' },
  { label: 'Contact', to: '/#contact' },
];

export const FOOTER_LINKS = {
  Explore: [
    { label: 'Home', to: '/' },
    { label: 'All Peptides', to: '/shop' },
    { label: 'Why ALLUVI', to: '/#why' },
    { label: 'FAQ', to: '/#faq' },
    { label: 'Contact', to: '/#contact' },
  ],
  Categories: [
    { label: 'Healing & Recovery', to: '/shop?cat=Healing+%26+Recovery' },
    { label: 'Weight Management', to: '/shop?cat=Weight+Management' },
    { label: 'Energy & Vitality', to: '/shop?cat=Energy+%26+Vitality' },
    { label: 'Anti-Aging', to: '/shop?cat=Anti-Aging' },
  ],
  Legal: [
    { label: 'Research Disclaimer', to: '/#disclaimer' },
    { label: 'Privacy Policy', to: '/#disclaimer' },
    { label: 'Terms & Conditions', to: '/#disclaimer' },
    { label: 'Shipping & Returns', to: '/#disclaimer' },
  ],
};

export const DISCLAIMER =
  'All ALLUVI products are sold strictly as reference materials for in-vitro laboratory research and development use only. They are not drugs, foods, cosmetics or supplements, and are not intended to diagnose, treat, cure or prevent any condition, nor for human or veterinary consumption. By ordering you confirm you are a qualified researcher.';

export const CATEGORIES = [
  'Healing & Recovery',
  'Weight Management',
  'Energy & Vitality',
  'Mood & Cognitive',
  'Anti-Aging',
] as const;
