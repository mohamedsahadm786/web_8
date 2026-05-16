import { IconAtom } from './icons';

/** Shown when a real image file is missing — keeps the layout intact. */
export default function Placeholder({ label }: { label?: string }) {
  return (
    <div className="relative grid h-full w-full place-items-center overflow-hidden bg-bg-soft">
      <div className="absolute inset-0 grid-bg opacity-40" />
      <div className="relative flex flex-col items-center gap-2 text-muted">
        <IconAtom className="h-9 w-9 animate-spin-slow text-lume/60" />
        {label && (
          <span className="font-mono text-[0.6rem] uppercase tracking-[0.2em]">
            {label}
          </span>
        )}
      </div>
    </div>
  );
}
