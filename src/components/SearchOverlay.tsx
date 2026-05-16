import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { products } from '@/data/products';
import { productImg } from '@/lib/images';
import { price } from '@/lib/format';
import { IconClose, IconSearch, IconArrow } from './icons';

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function SearchOverlay({ open, onClose }: Props) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (open) setQuery('');
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products;
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.badge.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.blurb.toLowerCase().includes(q),
    );
  }, [query]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[130] flex flex-col bg-bg/95 backdrop-blur-xl"
        >
          <div className="shell flex items-center gap-4 border-b border-line py-6">
            <IconSearch className="h-6 w-6 shrink-0 text-lume" />
            <input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search peptides, doses, categories…"
              className="flex-1 bg-transparent font-display text-lg outline-none placeholder:text-muted md:text-2xl"
            />
            <button
              onClick={onClose}
              aria-label="Close search"
              className="grid h-10 w-10 place-items-center rounded-full border border-line text-muted hover:border-lume hover:text-lume"
            >
              <IconClose className="h-5 w-5" />
            </button>
          </div>

          <div className="shell flex-1 overflow-y-auto py-8">
            <p className="mb-5 font-mono text-[0.66rem] uppercase tracking-[0.2em] text-muted">
              {results.length} result{results.length === 1 ? '' : 's'}
            </p>
            {results.length === 0 ? (
              <p className="text-muted">
                No compounds match “{query}”. Try a different term.
              </p>
            ) : (
              <div className="grid gap-3 sm:grid-cols-2">
                {results.map((p) => {
                  const url = productImg(p.slug);
                  return (
                    <Link
                      key={p.slug}
                      to={`/product/${p.slug}`}
                      onClick={onClose}
                      className="card-surface group flex items-center gap-4 p-3 transition-colors hover:border-lume/50"
                    >
                      <div className="grid h-16 w-16 shrink-0 place-items-center rounded-xl bg-bg">
                        {url && (
                          <img
                            src={url}
                            alt={p.name}
                            className="h-full w-full object-contain p-1.5"
                          />
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <h3 className="truncate font-display text-sm">
                          {p.name} {p.badge}
                        </h3>
                        <span className="font-mono text-[0.6rem] uppercase tracking-wider text-cryo">
                          {p.category}
                        </span>
                      </div>
                      <span className="font-display text-sm text-lume">
                        {price(p.price)}
                      </span>
                      <IconArrow className="h-4 w-4 shrink-0 text-muted transition-transform group-hover:translate-x-1 group-hover:text-lume" />
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
