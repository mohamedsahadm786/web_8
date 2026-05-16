import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { galleryImgs } from '@/lib/images';
import type { Product } from '@/types';
import Placeholder from './Placeholder';
import { IconShield, IconDoc } from './icons';

/** Product-page image gallery: large stage + 4 thumbnails + floating proof badges. */
export default function ProductGallery({ product }: { product: Product }) {
  const images = galleryImgs(product.slug);
  const [active, setActive] = useState(0);

  return (
    <div className="flex flex-col gap-4">
      <div className="edge-glow group relative aspect-square overflow-hidden rounded-[1.6rem] border border-line bg-surface">
        <div className="absolute inset-0 grid-bg opacity-30" />
        <div className="aurora h-72 w-72 -left-10 -top-10 bg-lume/25" />
        <div className="aurora h-64 w-64 -bottom-10 -right-10 bg-cryo/20" />

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.04 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            {images[active] ? (
              <img
                src={images[active]}
                alt={`${product.name} view ${active + 1}`}
                className="h-full w-full object-contain p-10"
              />
            ) : (
              <Placeholder label={product.name} />
            )}
          </motion.div>
        </AnimatePresence>

        {/* floating proof badges */}
        <div className="absolute left-5 top-5 animate-float">
          <div className="glass flex items-center gap-2 rounded-xl px-3 py-2">
            <IconShield className="h-4 w-4 text-lume" />
            <span className="font-mono text-[0.62rem] uppercase tracking-wide">
              ≥99% Purity
            </span>
          </div>
        </div>
        <div className="absolute bottom-5 right-5 animate-float [animation-delay:1.4s]">
          <div className="glass flex items-center gap-2 rounded-xl px-3 py-2">
            <IconDoc className="h-4 w-4 text-cryo" />
            <span className="font-mono text-[0.62rem] uppercase tracking-wide">
              Batch COA
            </span>
          </div>
        </div>
      </div>

      {/* thumbnails */}
      <div className="grid grid-cols-4 gap-3">
        {Array.from({ length: 4 }).map((_, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            disabled={!images[i]}
            className={`relative aspect-square overflow-hidden rounded-xl border bg-surface transition-all duration-300 ${
              active === i
                ? 'border-lume shadow-[0_0_22px_-6px_rgba(155,255,91,0.6)]'
                : 'border-line hover:border-muted'
            } ${!images[i] ? 'opacity-40' : ''}`}
            aria-label={`View image ${i + 1}`}
          >
            {images[i] ? (
              <img
                src={images[i]}
                alt=""
                className="h-full w-full object-contain p-2.5"
              />
            ) : (
              <span className="grid h-full place-items-center font-mono text-[0.6rem] text-muted">
                {i + 1}
              </span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
