import { whatsappLink } from '@/lib/format';
import { IconWhatsapp } from './icons';

export default function WhatsappButton() {
  return (
    <a
      href={whatsappLink(
        "Hello ALLUVI, I'd like to ask about your research peptides.",
      )}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="group fixed bottom-24 right-4 z-[90] grid h-14 w-14 animate-pulseglow place-items-center rounded-full bg-lume text-bg shadow-lg md:bottom-6 md:right-6"
    >
      <IconWhatsapp className="h-7 w-7" />
      <span className="pointer-events-none absolute right-16 hidden whitespace-nowrap rounded-full bg-surface px-3 py-1.5 font-mono text-[0.62rem] uppercase tracking-wider text-ink opacity-0 transition-opacity duration-300 group-hover:opacity-100 md:block">
        Chat with ALLUVI
      </span>
    </a>
  );
}
