import { Link } from 'react-router-dom';
import { BRAND, FOOTER_LINKS, DISCLAIMER } from '@/lib/constants';
import Logo from './Logo';
import { IconMail, IconPhone, IconPin, IconArrowUp } from './icons';

export default function Footer() {
  return (
    <footer className="relative mt-10 overflow-hidden border-t border-line bg-bg-soft">
      <div className="aurora left-1/4 top-0 h-72 w-72 bg-lume/10" />
      <div className="aurora right-10 bottom-10 h-64 w-64 bg-cryo/10" />

      {/* giant wordmark */}
      <div className="pointer-events-none select-none overflow-hidden">
        <div className="display text-stroke whitespace-nowrap text-center text-[18vw] leading-none opacity-[0.5]">
          ALLUVI
        </div>
      </div>

      <div className="shell relative pb-14 pt-4">
        <div className="grid gap-10 border-b border-line pb-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          {/* brand col */}
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-[0.86rem] leading-relaxed text-muted">
              {BRAND.promise}
            </p>
            <div className="mt-5 space-y-2.5 text-[0.82rem] text-muted">
              <a
                href={`mailto:${BRAND.email}`}
                className="flex items-center gap-2.5 hover:text-lume"
              >
                <IconMail className="h-4 w-4 text-lume" /> {BRAND.email}
              </a>
              <a
                href={`tel:${BRAND.phone.replace(/\s/g, '')}`}
                className="flex items-center gap-2.5 hover:text-lume"
              >
                <IconPhone className="h-4 w-4 text-lume" /> {BRAND.phone}
              </a>
              <p className="flex items-start gap-2.5">
                <IconPin className="mt-0.5 h-4 w-4 shrink-0 text-lume" />
                {BRAND.address}
              </p>
            </div>
          </div>

          {/* link cols */}
          {Object.entries(FOOTER_LINKS).map(([title, links]) => (
            <div key={title}>
              <h3 className="font-mono text-[0.66rem] uppercase tracking-[0.2em] text-ink">
                {title}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {links.map((l) => (
                  <li key={l.label}>
                    <Link
                      to={l.to}
                      className="text-[0.84rem] text-muted transition-colors hover:text-lume"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* disclaimer */}
        <div
          id="disclaimer"
          className="mt-8 rounded-2xl border border-line bg-bg/60 p-5"
        >
          <p className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-lume">
            Research-use disclaimer
          </p>
          <p className="mt-2 text-[0.78rem] leading-relaxed text-muted">
            {DISCLAIMER}
          </p>
        </div>

        {/* bottom bar */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 text-center md:flex-row md:text-left">
          <p className="font-mono text-[0.66rem] uppercase tracking-wider text-muted">
            © {new Date().getFullYear()} {BRAND.name} — Precision research peptides.
          </p>
          <div className="flex items-center gap-3">
            {Object.entries(BRAND.social).map(([k, url]) => (
              <a
                key={k}
                href={url}
                target="_blank"
                rel="noreferrer"
                className="grid h-9 w-9 place-items-center rounded-full border border-line font-mono text-[0.6rem] uppercase text-muted transition-colors hover:border-lume hover:text-lume"
              >
                {k[0]}
              </a>
            ))}
            <button
              onClick={() =>
                window.scrollTo({ top: 0, behavior: 'smooth' })
              }
              aria-label="Back to top"
              className="grid h-9 w-9 place-items-center rounded-full border border-line text-muted transition-colors hover:border-lume hover:text-lume"
            >
              <IconArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
