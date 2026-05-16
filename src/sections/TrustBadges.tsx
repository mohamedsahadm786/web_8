import Reveal from '@/components/Reveal';
import {
  IconShield,
  IconDoc,
  IconTruck,
  IconFlask,
} from '@/components/icons';

const badges = [
  {
    icon: IconShield,
    title: '≥99% Purity',
    text: 'HPLC + mass-spec verified on every lot.',
  },
  {
    icon: IconDoc,
    title: 'Batch COA',
    text: 'A signed certificate of analysis with each order.',
  },
  {
    icon: IconTruck,
    title: 'UAE-Wide',
    text: 'Same-day dispatch across all seven emirates.',
  },
  {
    icon: IconFlask,
    title: 'Research-Grade',
    text: 'Cleanroom lyophilised, inert-atmosphere sealed.',
  },
];

export default function TrustBadges() {
  return (
    <section className="relative py-10">
      <div className="shell">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {badges.map((b, i) => (
            <Reveal key={b.title} delay={i * 0.08}>
              <div className="group flex h-full items-center gap-4 rounded-2xl border border-line bg-surface/60 p-5 transition-colors hover:border-lume/40">
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-line text-lume transition-all duration-300 group-hover:rotate-6 group-hover:bg-lume group-hover:text-bg">
                  <b.icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-[0.95rem]">{b.title}</h3>
                  <p className="mt-1 text-[0.78rem] leading-snug text-muted">
                    {b.text}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
