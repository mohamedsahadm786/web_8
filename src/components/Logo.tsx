import { img } from '@/lib/images';

/** ALLUVI logo — uses logo/site-logo if present, else the wordmark. */
export default function Logo({ className = '' }: { className?: string }) {
  const custom = img('logo/site-logo');
  if (custom) {
    return <img src={custom} alt="ALLUVI" className={`h-8 w-auto ${className}`} />;
  }
  return (
    <span
      className={`group inline-flex items-center gap-2 ${className}`}
      aria-label="ALLUVI"
    >
      <svg viewBox="0 0 32 32" className="h-7 w-7" aria-hidden>
        <defs>
          <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#9bff5b" />
            <stop offset="1" stopColor="#36e6ff" />
          </linearGradient>
        </defs>
        <path
          d="M16 4 26 27h-4.6l-1.5-3.8h-7.8L10.6 27H6Z M14 18.4h4L16 11Z"
          fill="url(#lg)"
        />
        <circle cx="16" cy="7.5" r="1.9" fill="#36e6ff" />
      </svg>
      <span className="font-display text-lg font-bold tracking-[0.16em]">
        ALLUVI
      </span>
    </span>
  );
}
