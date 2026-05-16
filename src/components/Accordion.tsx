import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import type { Faq } from '@/types';
import { IconPlus } from './icons';

/** Expandable Q&A list. */
export default function Accordion({ items }: { items: Faq[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="flex flex-col gap-3">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div
            key={i}
            className={`card-surface overflow-hidden transition-colors duration-300 ${
              isOpen ? 'border-lume/40' : ''
            }`}
          >
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              className="flex w-full items-center gap-4 px-5 py-5 text-left md:px-7"
              aria-expanded={isOpen}
            >
              <span className="font-mono text-xs text-lume">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="flex-1 font-display text-[0.98rem] font-medium md:text-[1.05rem]">
                {item.q}
              </span>
              <span
                className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-all duration-400 ${
                  isOpen
                    ? 'rotate-[135deg] border-lume bg-lume text-bg'
                    : 'border-line text-muted'
                }`}
              >
                <IconPlus className="h-4 w-4" />
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p className="px-5 pb-6 pl-[3.4rem] text-[0.92rem] leading-relaxed text-muted md:px-7 md:pl-[4.1rem]">
                    {item.a}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
