import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { products } from '@/data/products';
import { CATEGORIES } from '@/lib/constants';
import SectionHeading from '@/components/SectionHeading';
import ProductCard from '@/components/ProductCard';
import Reveal from '@/components/Reveal';
import { IconArrow } from '@/components/icons';

const tabs = ['All', ...CATEGORIES] as const;

export default function ProductsSection() {
  const [tab, setTab] = useState<(typeof tabs)[number]>('All');
  const list = (tab === 'All'
    ? products
    : products.filter((p) => p.category === tab)
  ).slice(0, 6);

  return (
    <section id="products" className="section-pad relative">
      <div className="aurora right-0 top-20 h-72 w-72 bg-cryo/10" />
      <div className="shell">
        <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Our peptides"
            title={
              <>
                Reference-grade <span className="text-lume">compounds</span>,
                lot-verified.
              </>
            }
            intro="Every vial ships lyophilised, sealed and accompanied by a batch-specific certificate of analysis."
          />
          <Reveal delay={0.1}>
            <Link
              to="/shop"
              className="btn btn-ghost shrink-0"
            >
              View all 8 <IconArrow className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>

        {/* category tabs */}
        <Reveal delay={0.12}>
          <div className="mt-9 flex flex-wrap gap-2">
            {tabs.map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`relative rounded-full px-4 py-2 font-mono text-[0.66rem] uppercase tracking-wider transition-colors duration-300 ${
                  tab === t
                    ? 'text-bg'
                    : 'text-muted hover:text-ink'
                }`}
              >
                {tab === t && (
                  <motion.span
                    layoutId="prod-tab"
                    className="absolute inset-0 -z-10 rounded-full bg-lume"
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  />
                )}
                {tab !== t && (
                  <span className="absolute inset-0 -z-10 rounded-full border border-line" />
                )}
                {t}
              </button>
            ))}
          </div>
        </Reveal>

        {/* grid */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => (
              <motion.div
                key={p.slug}
                layout
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                <ProductCard product={p} index={i} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {list.length === 0 && (
          <p className="mt-10 text-center font-mono text-sm text-muted">
            New compounds joining this domain soon.
          </p>
        )}
      </div>
    </section>
  );
}
