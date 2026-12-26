import Image from 'next/image';
import FadeInSection from '@/components/FadeInSection';

const pillars = [
  {
    title: 'Crafted in Small Batches',
    description: 'We prepare our oils in small batches, giving attention to the ingredients, blending and freshness in every bottle.',
  },
  {
    title: 'Inspired by Our Roots',
    description: 'Our ingredients draw inspiration from traditional herbal practices and the natural richness of Tamil Nadu, bringing heritage and everyday care together.',
  },
];

const AboutSection = () => {
  return (
    <section id="about" className="w-full bg-surface py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <FadeInSection as="div" className="space-y-6">
            <span className="inline-flex items-center rounded-full bg-brand-secondary/20 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-brand-primary">
              ABOUT PRAGHA
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl text-brand-primary">
              Rooted in Nature. Made with Care.
            </h2>
            <p className="text-lg text-brand-primary/80">
              At Pragha, our story begins with the wisdom of traditional herbal care and the richness of nature. Inspired by the herbs grown on our farms in Tamil Nadu, we bring together time-honoured ingredients and thoughtful preparation to create hair care that feels close to home.
            </p>
            <p className="text-lg text-brand-primary/80">
              From nourishing botanicals to carefully prepared oils, every blend reflects our belief in simple, nature-inspired self-care.
            </p>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {pillars.map((pillar) => (
                <div key={pillar.title} className="rounded-2xl border border-brand-primary/10 bg-white/90 p-5 shadow-sm">
                  <h3 className="font-heading text-xl text-brand-primary">{pillar.title}</h3>
                  <p className="mt-2 text-sm text-brand-primary/70">{pillar.description}</p>
                </div>
              ))}
            </div>
          </FadeInSection>

          <FadeInSection as="div" className="relative mx-auto w-full max-w-lg">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-2xl">
              <Image
                src="/BotanicalDisplay.png"
                alt="Happy Pragha customers with herbal ingredients"
                width={1086}
                height={1448}
                className="h-full w-full object-contain"
              />
            </div>
          </FadeInSection>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
