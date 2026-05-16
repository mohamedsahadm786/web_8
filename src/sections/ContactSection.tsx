import { useState } from 'react';
import Reveal from '@/components/Reveal';
import Img from '@/components/Img';
import { BRAND } from '@/lib/constants';
import { whatsappLink } from '@/lib/format';
import {
  IconMail,
  IconPhone,
  IconPin,
  IconClock,
  IconArrow,
  IconWhatsapp,
  IconCheck,
} from '@/components/icons';

export default function ContactSection() {
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);

  const contacts = [
    { icon: IconMail, label: 'Email', value: BRAND.email, href: `mailto:${BRAND.email}` },
    { icon: IconPhone, label: 'Phone', value: BRAND.phone, href: `tel:${BRAND.phone.replace(/\s/g, '')}` },
    { icon: IconPin, label: 'Lab', value: BRAND.address },
    { icon: IconClock, label: 'Hours', value: BRAND.hours },
  ];

  return (
    <section id="contact" className="section-pad relative">
      <div className="shell">
        {/* newsletter banner */}
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-line">
            <Img
              slot="extra/E_3"
              alt=""
              wrapClassName="absolute inset-0 h-full w-full"
              className="h-full w-full object-cover opacity-30"
              label="ALLUVI"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-bg via-bg/85 to-bg/40" />
            <div className="aurora left-1/3 top-0 h-64 w-64 animate-aurora bg-lume/20" />
            <div className="scanlines absolute inset-0" />

            <div className="relative grid gap-8 p-7 md:grid-cols-[1.1fr_1fr] md:p-12">
              <div>
                <span className="eyebrow">Research circle</span>
                <h2 className="display mt-4 text-[clamp(1.8rem,4vw,2.9rem)]">
                  Unlock <span className="text-lume">10% off</span> your
                  first order.
                </h2>
                <p className="mt-4 max-w-md text-[0.92rem] leading-relaxed text-muted">
                  Join the ALLUVI research circle for purity bulletins, new
                  compound releases and a one-time 10% research credit.
                </p>
              </div>

              <div className="flex flex-col justify-center">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (email.trim()) setDone(true);
                  }}
                  className="flex flex-col gap-3 sm:flex-row"
                >
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="researcher@lab.ae"
                    className="flex-1 rounded-full border border-line bg-bg/80 px-5 py-3.5 text-sm outline-none transition-colors placeholder:text-muted focus:border-lume"
                  />
                  <button type="submit" className="btn btn-primary shrink-0">
                    {done ? (
                      <>
                        <IconCheck className="h-4 w-4" /> Joined
                      </>
                    ) : (
                      <>
                        Subscribe <IconArrow className="h-4 w-4" />
                      </>
                    )}
                  </button>
                </form>
                <p className="mt-3 font-mono text-[0.6rem] uppercase tracking-wider text-muted">
                  {done
                    ? 'Welcome aboard — your code will arrive by email.'
                    : 'No spam. Unsubscribe anytime. Research use only.'}
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* contact grid */}
        <div className="mt-5 grid gap-3 md:grid-cols-[1.4fr_1fr_1fr]">
          <Reveal>
            <div className="flex h-full flex-col justify-between rounded-2xl border border-line bg-surface p-7">
              <div>
                <span className="eyebrow">Get in touch</span>
                <h3 className="display mt-4 text-2xl">
                  Talk to the ALLUVI lab.
                </h3>
                <p className="mt-3 text-[0.88rem] leading-relaxed text-muted">
                  Order confirmations, technical data and bulk enquiries are
                  handled directly over WhatsApp.
                </p>
              </div>
              <a
                href={whatsappLink(
                  "Hello ALLUVI, I'd like to discuss a research order.",
                )}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary mt-6 self-start"
              >
                <IconWhatsapp className="h-5 w-5" /> Message ALLUVI
              </a>
            </div>
          </Reveal>

          <div className="grid gap-3 md:col-span-2 md:grid-cols-2">
            {contacts.map((c, i) => (
              <Reveal key={c.label} delay={i * 0.07}>
                <a
                  href={c.href ?? undefined}
                  className={`group flex h-full items-start gap-4 rounded-2xl border border-line bg-surface p-5 transition-colors ${
                    c.href ? 'hover:border-lume/40' : ''
                  }`}
                >
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-line text-lume">
                    <c.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="font-mono text-[0.58rem] uppercase tracking-widest text-muted">
                      {c.label}
                    </span>
                    <p className="mt-1 text-[0.88rem] leading-snug">
                      {c.value}
                    </p>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
