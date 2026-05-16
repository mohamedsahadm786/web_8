import type { Product } from '@/types';

export const products: Product[] = [
  {
    slug: 'bpc-157-tb-500-40mg',
    name: 'BPC-157 & TB-500',
    badge: '40 MG BLEND',
    category: 'Healing & Recovery',
    price: 450,
    tint: 'lume',
    hot: true,
    blurb:
      'A dual-peptide recovery blend studied for tissue repair, angiogenesis and connective-tissue research models.',
    description: [
      'ALLUVI BPC-157 & TB-500 pairs two of the most-referenced recovery peptides in a single 40mg research vial. BPC-157, a synthetic pentadecapeptide, is widely studied for its role in cytoprotection and gut-tissue models, while TB-500 — a synthetic fragment of Thymosin Beta-4 — is investigated for actin regulation and cell migration.',
      'Each lot is reconstituted-ready, lyophilised under inert atmosphere and shipped with a batch-specific certificate of analysis. Purity is verified at ≥99% by reverse-phase HPLC and confirmed by mass spectrometry before release.',
    ],
    benefits: [
      { title: 'Tissue-repair models', text: 'A leading reference compound in connective-tissue and tendon research.' },
      { title: 'Angiogenesis study', text: 'Investigated for vascular formation and micro-circulation pathways.' },
      { title: 'Dual-action blend', text: 'Two complementary peptides pre-balanced in one stable vial.' },
    ],
    specs: [
      { label: 'Form', value: 'Lyophilised powder' },
      { label: 'Purity', value: '≥99% (HPLC + MS)' },
      { label: 'Vial', value: '40mg combined' },
      { label: 'Storage', value: '−20°C, desiccated' },
    ],
  },
  {
    slug: 'glow-70mg',
    name: 'Glow',
    badge: '70 MG',
    category: 'Anti-Aging',
    price: 520,
    tint: 'plasma',
    hot: true,
    blurb:
      'A high-concentration anti-aging research blend exploring skin-quality, pigmentation and collagen pathways.',
    description: [
      'ALLUVI Glow 70mg is a concentrated research blend formulated around peptides studied for dermal repair, melanocyte signalling and collagen synthesis. It is a popular reference material for in-vitro skin-model and longevity research.',
      'The 70mg vial is produced in a controlled cleanroom environment and lot-tested for identity, purity and endotoxin levels. Every order ships with full analytical documentation.',
    ],
    benefits: [
      { title: 'Dermal-quality research', text: 'Studied across skin elasticity and surface-quality models.' },
      { title: 'Pigmentation pathways', text: 'A reference compound for melanocyte and tone research.' },
      { title: 'High concentration', text: 'A generous 70mg vial for extended study protocols.' },
    ],
    specs: [
      { label: 'Form', value: 'Lyophilised powder' },
      { label: 'Purity', value: '≥99% (HPLC + MS)' },
      { label: 'Vial', value: '70mg' },
      { label: 'Storage', value: '−20°C, desiccated' },
    ],
  },
  {
    slug: 'nad-1000mg',
    name: 'NAD+',
    badge: '1000 MG',
    category: 'Energy & Vitality',
    price: 380,
    tint: 'cryo',
    hot: true,
    blurb:
      'Nicotinamide adenine dinucleotide — a coenzyme central to cellular-energy and longevity research.',
    description: [
      'ALLUVI NAD+ 1000mg supplies a high-dose research vial of nicotinamide adenine dinucleotide, the coenzyme at the heart of mitochondrial energy transfer, sirtuin activity and DNA-repair signalling. It is one of the most-requested compounds in cellular-ageing research.',
      'Produced to pharmaceutical-grade specification and verified by HPLC, each lot is released with a certificate of analysis and shipped cold-chain where required.',
    ],
    benefits: [
      { title: 'Cellular-energy models', text: 'Central to mitochondrial and metabolic-rate research.' },
      { title: 'Longevity signalling', text: 'Studied alongside sirtuin and DNA-repair pathways.' },
      { title: 'High-dose vial', text: 'A full 1000mg for demanding research protocols.' },
    ],
    specs: [
      { label: 'Form', value: 'Lyophilised powder' },
      { label: 'Purity', value: '≥99% (HPLC)' },
      { label: 'Vial', value: '1000mg' },
      { label: 'Storage', value: '−20°C, desiccated' },
    ],
  },
  {
    slug: 'retatrutide-20mg',
    name: 'Retatrutide',
    badge: '20 MG',
    category: 'Weight Management',
    price: 410,
    tint: 'lume',
    hot: true,
    blurb:
      'A triple-agonist research peptide studied across GLP-1, GIP and glucagon receptor pathways.',
    description: [
      'ALLUVI Retatrutide 20mg is a next-generation triple-receptor agonist research peptide, investigated for its simultaneous activity at GLP-1, GIP and glucagon receptors. It is a leading reference material in metabolic and weight-regulation research.',
      'Each 20mg vial is lyophilised under inert gas and verified at ≥99% purity by reverse-phase HPLC with mass-spec confirmation. A batch certificate accompanies every order.',
    ],
    benefits: [
      { title: 'Triple-agonist study', text: 'Activity across three metabolic receptor pathways in one molecule.' },
      { title: 'Weight-regulation models', text: 'A current reference compound in appetite and energy-balance research.' },
      { title: 'Verified identity', text: 'HPLC + mass-spec confirmation on every lot.' },
    ],
    specs: [
      { label: 'Form', value: 'Lyophilised powder' },
      { label: 'Purity', value: '≥99% (HPLC + MS)' },
      { label: 'Vial', value: '20mg' },
      { label: 'Storage', value: '−20°C, desiccated' },
    ],
  },
  {
    slug: 'retatrutide-40mg',
    name: 'Retatrutide',
    badge: '40 MG',
    category: 'Weight Management',
    price: 690,
    tint: 'cryo',
    blurb:
      'The high-capacity Retatrutide vial for extended triple-agonist metabolic research.',
    description: [
      'ALLUVI Retatrutide 40mg doubles the capacity of our standard vial for laboratories running extended or large-cohort metabolic studies. The same triple-receptor agonist — GLP-1, GIP and glucagon — at a research-economical scale.',
      'Manufactured to identical specification and released only after ≥99% HPLC purity and mass-spec identity confirmation, with full lot documentation included.',
    ],
    benefits: [
      { title: 'Extended protocols', text: 'A 40mg vial sized for long-running research programmes.' },
      { title: 'Triple-receptor activity', text: 'GLP-1, GIP and glucagon pathways in a single compound.' },
      { title: 'Research-economical', text: 'Lower cost-per-milligram for high-volume study.' },
    ],
    specs: [
      { label: 'Form', value: 'Lyophilised powder' },
      { label: 'Purity', value: '≥99% (HPLC + MS)' },
      { label: 'Vial', value: '40mg' },
      { label: 'Storage', value: '−20°C, desiccated' },
    ],
  },
  {
    slug: 'tirzepatide-5mg',
    name: 'Tirzepatide',
    badge: '5 MG',
    category: 'Weight Management',
    price: 190,
    tint: 'lume',
    blurb:
      'An entry-scale dual-agonist research vial for GLP-1 and GIP metabolic study.',
    description: [
      'ALLUVI Tirzepatide 5mg is a dual GLP-1 / GIP receptor agonist research peptide supplied in a 5mg vial — an accessible scale for pilot studies and method development.',
      'Lyophilised under inert atmosphere and verified at ≥99% purity by HPLC with mass-spec confirmation. Each lot ships with a batch-specific certificate of analysis.',
    ],
    benefits: [
      { title: 'Dual-agonist study', text: 'GLP-1 and GIP receptor activity in one reference compound.' },
      { title: 'Pilot-study scale', text: 'A 5mg vial ideal for method development and small protocols.' },
      { title: 'Verified purity', text: '≥99% confirmed by HPLC and mass spectrometry.' },
    ],
    specs: [
      { label: 'Form', value: 'Lyophilised powder' },
      { label: 'Purity', value: '≥99% (HPLC + MS)' },
      { label: 'Vial', value: '5mg' },
      { label: 'Storage', value: '−20°C, desiccated' },
    ],
  },
  {
    slug: 'tirzepatide-20mg',
    name: 'Tirzepatide',
    badge: '20 MG',
    category: 'Weight Management',
    price: 430,
    tint: 'cryo',
    hot: true,
    blurb:
      'The standard-capacity dual-agonist Tirzepatide vial for core metabolic research.',
    description: [
      'ALLUVI Tirzepatide 20mg is our standard research vial of the dual GLP-1 / GIP receptor agonist — the workhorse format for laboratories studying appetite signalling, glucose handling and energy balance.',
      'Produced in a controlled environment, lyophilised under inert gas and released at ≥99% HPLC purity with mass-spec identity confirmation and full lot documentation.',
    ],
    benefits: [
      { title: 'Core research vial', text: 'The 20mg standard for ongoing metabolic study.' },
      { title: 'Dual-receptor agonist', text: 'GLP-1 and GIP pathways combined in one molecule.' },
      { title: 'Documented lots', text: 'Certificate of analysis on every shipment.' },
    ],
    specs: [
      { label: 'Form', value: 'Lyophilised powder' },
      { label: 'Purity', value: '≥99% (HPLC + MS)' },
      { label: 'Vial', value: '20mg' },
      { label: 'Storage', value: '−20°C, desiccated' },
    ],
  },
  {
    slug: 'tirzepatide-40mg',
    name: 'Tirzepatide',
    badge: '40 MG',
    category: 'Weight Management',
    price: 720,
    tint: 'plasma',
    blurb:
      'The high-capacity Tirzepatide vial for large-cohort and extended metabolic research.',
    description: [
      'ALLUVI Tirzepatide 40mg is the high-capacity format of our dual GLP-1 / GIP agonist, sized for extended protocols and large-cohort metabolic research without repeated reordering.',
      'Identical specification to our smaller vials — ≥99% HPLC purity, mass-spec confirmed identity, inert-atmosphere lyophilisation — at a research-economical milligram cost.',
    ],
    benefits: [
      { title: 'High-capacity vial', text: '40mg sized for extended, large-scale research.' },
      { title: 'Dual-agonist activity', text: 'GLP-1 and GIP receptor pathways in one compound.' },
      { title: 'Best milligram value', text: 'Lower cost-per-mg for high-volume laboratories.' },
    ],
    specs: [
      { label: 'Form', value: 'Lyophilised powder' },
      { label: 'Purity', value: '≥99% (HPLC + MS)' },
      { label: 'Vial', value: '40mg' },
      { label: 'Storage', value: '−20°C, desiccated' },
    ],
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function relatedProducts(slug: string, n = 3): Product[] {
  const current = getProduct(slug);
  if (!current) return products.slice(0, n);
  const sameCat = products.filter(
    (p) => p.slug !== slug && p.category === current.category,
  );
  const others = products.filter(
    (p) => p.slug !== slug && p.category !== current.category,
  );
  return [...sameCat, ...others].slice(0, n);
}
