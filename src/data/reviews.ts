import type { Review } from '@/types';

export const reviews: Review[] = [
  {
    name: 'Dr. Michael Reed',
    role: 'Research Lead · Biochem Lab',
    avatar: 'testimonials/home-testimonial-michael-reed',
    quote:
      'The certificates of analysis are genuine and batch-specific. ALLUVI is the first UAE supplier whose HPLC data has matched our own independent verification every single time.',
    date: 'Mar 2026',
    rating: 5,
  },
  {
    name: 'Emily Carter',
    role: 'Lab Manager · Cellular Research',
    avatar: 'testimonials/home-testimonial-emily-carter',
    quote:
      'Cold-chain handling is flawless and dispatch is genuinely same-day. Vials arrive properly lyophilised, sealed and documented — nothing left to chance.',
    date: 'Feb 2026',
    rating: 5,
  },
  {
    name: 'Sofia Bennett',
    role: 'Principal Investigator',
    avatar: 'testimonials/home-testimonial-sofia-bennett',
    quote:
      'We switched our entire metabolic-research supply to ALLUVI. Consistency between lots is the difference — our results are finally reproducible.',
    date: 'Feb 2026',
    rating: 5,
  },
  {
    name: 'Dr. Omar Haddad',
    role: 'Analytical Chemist',
    avatar: '',
    quote:
      'Purity claims hold up under mass spec. That is rare in this market and exactly why we keep reordering.',
    date: 'Jan 2026',
    rating: 5,
  },
  {
    name: 'Hannah Klein',
    role: 'Study Coordinator',
    avatar: '',
    quote:
      'Ordering, tracking and documentation are seamless. The team answers technical questions properly instead of with sales talk.',
    date: 'Jan 2026',
    rating: 5,
  },
  {
    name: 'Daniel Voss',
    role: 'Biotech Procurement',
    avatar: '',
    quote:
      'Fast across all seven emirates and the packaging is lab-grade. ALLUVI has become our default research-peptide partner.',
    date: 'Dec 2025',
    rating: 5,
  },
];

/** Short lines for the top ticker strip. */
export const tickerReviews = [
  '≥99% HPLC-verified purity',
  'Same-day dispatch across the UAE',
  'Batch-specific certificate of analysis',
  'Mass-spec confirmed identity',
  'Cold-chain handled, lab-grade packaging',
  'Trusted by 40+ UAE research labs',
];
