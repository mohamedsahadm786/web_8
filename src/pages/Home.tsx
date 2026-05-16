import ReviewsTicker from '@/sections/ReviewsTicker';
import Hero from '@/sections/Hero';
import CategoryRail from '@/sections/CategoryRail';
import ProductsSection from '@/sections/ProductsSection';
import ImageBand from '@/sections/ImageBand';
import WhySection from '@/sections/WhySection';
import FaqSection from '@/sections/FaqSection';
import TrustBadges from '@/sections/TrustBadges';
import ContactSection from '@/sections/ContactSection';

export default function Home() {
  return (
    <>
      <ReviewsTicker />
      <Hero />
      <CategoryRail />
      <ProductsSection />
      <ImageBand
        slot="about/video"
        eyebrow="Peak performance"
        title={
          <>
            Unlock your <span className="text-lume">peak</span> research.
          </>
        }
        text="From recovery science to metabolic study, ALLUVI supplies the verified inputs that make demanding protocols reproducible."
        ctaLabel="Explore the range"
        ctaTo="/shop"
        tags={['Recovery', 'Metabolic', 'Longevity']}
      />
      <WhySection />
      <ImageBand
        slot="extra/E_2"
        eyebrow="Science meets wellness"
        title={
          <>
            Where data becomes <span className="text-lume">discovery</span>.
          </>
        }
        text="Every ALLUVI compound is a documented data point — traceable from cleanroom to certificate, so your findings stand on solid ground."
        ctaLabel="Why ALLUVI"
        ctaTo="/#why"
        tags={['HPLC verified', 'Mass-spec', 'Batch COA']}
      />
      <FaqSection />
      <TrustBadges />
      <ContactSection />
    </>
  );
}
