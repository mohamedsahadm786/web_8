import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';

const KEY = 'alluvi-cookie-ok';

export default function CookieBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const id = window.setTimeout(() => {
      if (!localStorage.getItem(KEY)) setShow(true);
    }, 1400);
    return () => window.clearTimeout(id);
  }, []);

  function accept() {
    localStorage.setItem(KEY, '1');
    setShow(false);
  }

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 120, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 120, opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="glass fixed bottom-24 left-4 z-[95] max-w-sm rounded-2xl p-5 md:bottom-6 md:left-6"
        >
          <p className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-lume">
            Privacy
          </p>
          <p className="mt-2 text-[0.82rem] leading-relaxed text-muted">
            ALLUVI uses essential cookies to keep your research cart and
            preferences working. No tracking, no resale of data.
          </p>
          <div className="mt-4 flex gap-2">
            <button onClick={accept} className="btn btn-primary !py-2 !px-5 text-xs">
              Accept
            </button>
            <button
              onClick={() => setShow(false)}
              className="btn btn-ghost !py-2 !px-5 text-xs"
            >
              Dismiss
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
