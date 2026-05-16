import SectionHeading from '@/components/SectionHeading';
import Reveal from '@/components/Reveal';
import TiltCard from '@/components/TiltCard';
import Counter from '@/components/Counter';
import Img from '@/components/Img';
import {
  IconShield,
  IconLab,
  IconTruck,
  IconAtom,
} from '@/components/icons';

const features = [
  {
    icon: IconShield,
    title: 'Verified Purity',
    text: 'Every lot is analysed by reverse-phase HPLC and confirmed by mass spectrometry before it leaves the lab.',
  },
  {
    icon: IconLab,
    title: 'Cleanroom Origin',
    text: 'Compounds are lyophilised under inert atmosphere in a controlled, temperature-logged environment.',
  },
  {
    icon: IconTruck,
    title: 'Same-Day UAE Dispatch',
    text: 'Confirmed orders ship the same day with cold-chain handling across all seven emirates.',
  },
];

const stats = [
  { to: 99.4, suffix: '%', decimals: 1, label: 'Average HPLC purity' },
  { to: 40, suffix: '+', decimals: 0, label: 'UAE research labs served' },
  { to: 12000, suffix: '+', decimals: 0, label: 'Vials documented & shipped' },
  { to: 24, suffix: 'h', decimals: 0, label: 'Typical dispatch window' },
];

export default function WhySection() {
  return (
    <section id="why" className="section-pad relative">
      <div className="aurora left-[-5%] top-10 h-80 w-80 bg-lume/10" />
      <div className="shell">
        <div className="grid items-start gap-12 lg:grid-cols-[1fr_0.9fr]">
          {/* left: heading + features */}
          <div>
            <SectionHeading
              eyebrow="Why ALLUVI"
              title={
                <>
                  Science, <span className="text-lume">verified</span> —
                  not promised.
                </>
              }
              intro="ALLUVI exists because reproducible research needs reproducible inputs. We treat every vial as data."
            />
            <div className="mt-9 flex flex-col gap-3">
              {features.map((f, i) => (
                <Reveal key={f.title} delay={i * 0.1}>
                  <div className="group flex gap-4 rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-lume/40">
                    <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-line text-lume transition-colors group-hover:bg-lume group-hover:text-bg">
                      <f.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-[1.02rem]">
                        {f.title}
                      </h3>
                      <p className="mt-1.5 text-[0.86rem] leading-relaxed text-muted">
                        {f.text}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* right: image + stats */}
          <div className="flex flex-col gap-4">
            <Reveal dir="left">
              <TiltCard className="group" max={8}>
                <div className="edge-glow relative overflow-hidden rounded-[1.6rem] border border-line">
                  <Img
                    slot="extra/E_1"
                    alt="ALLUVI research environment"
                    wrapClassName="aspect-[4/3]"
                    className="h-full w-full object-cover"
                    label="ALLUVI Lab"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-bg/80 to-transparent" />
                  <div className="absolute bottom-4 left-4 flex items-center gap-2">
                    <IconAtom className="h-4 w-4 animate-spin-slow text-lume" />
                    <span className="font-mono text-[0.62rem] uppercase tracking-wider text-ink">
                      Controlled environment
                    </span>
                  </div>
                </div>
              </TiltCard>
            </Reveal>

            <div className="grid grid-cols-2 gap-3">
              {stats.map((s, i) => (
                <Reveal key={s.label} delay={i * 0.08}>
                  <div className="card-surface h-full p-5">
                    <div className="font-display text-[1.7rem] text-lume">
                      <Counter
                        to={s.to}
                        suffix={s.suffix}
                        decimals={s.decimals}
                      />
                    </div>
                    <div className="mt-1.5 font-mono text-[0.58rem] uppercase leading-relaxed tracking-wider text-muted">
                      {s.label}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
