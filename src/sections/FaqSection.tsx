import { faqs } from '@/data/faqs';
import { whatsappLink } from '@/lib/format';
import SectionHeading from '@/components/SectionHeading';
import Accordion from '@/components/Accordion';
import Reveal from '@/components/Reveal';
import { IconWhatsapp, IconAtom } from '@/components/icons';

export default function FaqSection() {
  return (
    <section id="faq" className="section-pad relative">
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          {/* left rail */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              eyebrow="Common questions"
              title={
                <>
                  Answers, <span className="text-lume">straight</span>.
                </>
              }
              intro="Everything researchers ask before their first ALLUVI order."
            />
            <Reveal delay={0.2}>
              <div className="mt-7 rounded-2xl border border-line bg-surface p-6">
                <IconAtom className="h-7 w-7 animate-spin-slow text-lume" />
                <p className="mt-4 font-display text-[1.05rem]">
                  Still have a question?
                </p>
                <p className="mt-2 text-[0.86rem] leading-relaxed text-muted">
                  Our technical team answers purity, storage and dispatch
                  queries directly.
                </p>
                <a
                  href={whatsappLink(
                    "Hello ALLUVI, I have a question about your research peptides.",
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary mt-5 w-full"
                >
                  <IconWhatsapp className="h-5 w-5" />
                  Ask on WhatsApp
                </a>
              </div>
            </Reveal>
          </div>

          {/* accordion */}
          <Reveal delay={0.1}>
            <Accordion items={faqs} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
