export type Category =
  | 'Healing & Recovery'
  | 'Weight Management'
  | 'Energy & Vitality'
  | 'Mood & Cognitive'
  | 'Anti-Aging';

export interface Product {
  slug: string;
  name: string;
  /** short dose / form label shown as a badge */
  badge: string;
  category: Category;
  price: number | null;
  /** card accent tint key */
  tint: 'lume' | 'cryo' | 'plasma';
  hot?: boolean;
  blurb: string;
  description: [string, string];
  benefits: { title: string; text: string }[];
  /** quick spec rows shown on the product page */
  specs: { label: string; value: string }[];
}

export interface Review {
  name: string;
  role: string;
  avatar: string;
  quote: string;
  date: string;
  rating: number;
}

export interface Faq {
  q: string;
  a: string;
}

export interface CartLine {
  slug: string;
  name: string;
  price: number | null;
  badge: string;
  qty: number;
}
