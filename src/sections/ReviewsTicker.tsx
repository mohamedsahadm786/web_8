import { tickerReviews } from '@/data/reviews';
import { IconCheck } from '@/components/icons';

/** Thin auto-scrolling strip of trust points — sits above the hero. */
export default function ReviewsTicker() {
  const items = [...tickerReviews, ...tickerReviews];
  return (
    <div className="relative overflow-hidden border-b border-line bg-bg-soft/60">
      <div className="marquee-mask flex">
        <div className="flex shrink-0 animate-marquee-fast items-center whitespace-nowrap py-2.5">
          {items.map((t, i) => (
            <span key={i} className="flex items-center gap-2.5 px-7">
              <span className="grid h-4 w-4 place-items-center rounded-full bg-lume/15">
                <IconCheck className="h-2.5 w-2.5 text-lume" />
              </span>
              <span className="text-[0.78rem] text-muted">{t}</span>
              <span className="h-1 w-1 rounded-full bg-cryo" />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
