import Image from 'next/image';
import Link from 'next/link';
import FadeInSection from '@/components/FadeInSection';

type PraghaIconName = 'leaf' | 'drop' | 'flask' | 'cart' | 'herbal' | 'poduthalai';

const iconPositions: Record<PraghaIconName, string> = {
  leaf: '-43px -9px',
  drop: '-112px -9px',
  flask: '-169px -8px',
  cart: '-230px -9px',
  herbal: '-78px -58px',
  poduthalai: '-194px -58px',
};

const smallIconPositions: Record<PraghaIconName, string> = {
  leaf: '-32px -7px',
  drop: '-82px -7px',
  flask: '-124px -6px',
  cart: '-168px -7px',
  herbal: '-57px -43px',
  poduthalai: '-142px -43px',
};

const PraghaIcon = ({
  name,
  small = false,
  white = false,
}: {
  name: PraghaIconName;
  small?: boolean;
  white?: boolean;
}) => (
  <span
    className={`block shrink-0 bg-no-repeat ${small ? 'h-9 w-9' : 'h-[52px] w-[52px]'} ${white ? 'brightness-0 invert' : ''}`}
    style={{
      backgroundImage: "url('/pragha_icons.png')",
      backgroundSize: small ? '239px 80px' : '326px 109px',
      backgroundPosition: small ? smallIconPositions[name] : iconPositions[name],
    }}
    aria-hidden="true"
  />
);

const Hero = () => {
  return (
    <section id="home" className="relative w-full bg-gradient-to-br from-[#f1f5f4] via-surface to-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
          <FadeInSection className="order-2 mx-auto w-full max-w-lg lg:order-1">
            <div className="relative">
              <Image
                src="/PraghaOilShowcase.png"
                alt="Pragha Herbal and Poduthalai hair oils displayed together"
                width={1286}
                height={1223}
                className="h-auto w-full object-contain"
                priority
              />
            </div>
          </FadeInSection>

          <FadeInSection
            as="div"
            className="order-1 flex flex-col items-start gap-5 text-left lg:order-2"
          >
            <span className="inline-flex items-center rounded-full border border-brand-primary/30 bg-white/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-brand-primary sm:tracking-[0.22em]">
              Herbal Hair Care by Pragha
            </span>
            <div>
              <h1 className="font-heading text-[clamp(1.75rem,8vw,3rem)] font-bold leading-[1.05] text-brand-primary lg:text-5xl xl:text-6xl">
                <span className="block whitespace-nowrap">Two Herbal Oils.</span>
                <span className="block whitespace-nowrap">Complete Hair Care.</span>
              </h1>
              <div className="mt-4 h-1.5 w-40 rounded-full bg-gradient-to-r from-brand-secondary via-[#d6a600] to-transparent" aria-hidden />
            </div>
            <p className="max-w-xl text-base leading-relaxed text-brand-primary/80 sm:text-lg">
              Discover Pragha’s herbal hair care range – the All-in-One Herbal Hair Oil for overall nourishment and the Poduthalai Hair Oil for traditional, scalp-friendly care.
            </p>
            <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="flex items-center gap-3 rounded-3xl bg-[#eaf5d8] px-4 py-3.5">
                <PraghaIcon name="herbal" />
                <div>
                  <h2 className="font-heading text-lg font-semibold leading-tight text-brand-primary">Herbal Hair Oil</h2>
                  <p className="mt-1 text-sm leading-snug text-brand-primary/85">All-round nourishment for stronger, fuller hair.</p>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-3xl bg-[#fff0c8] px-4 py-3.5">
                <PraghaIcon name="poduthalai" />
                <div>
                  <h2 className="font-heading text-lg font-semibold leading-tight text-brand-primary">Poduthalai Hair Oil</h2>
                  <p className="mt-1 text-sm leading-snug text-brand-primary/85">Traditional care to keep your scalp healthy.</p>
                </div>
              </div>
            </div>
            <div className="flex w-full flex-col gap-3 sm:flex-row">
              <Link
                href="/#products"
                prefetch={false}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0b4a23] px-6 py-3 text-base font-semibold text-white shadow-lg shadow-brand-primary/30 transition hover:bg-brand-teal"
              >
                <PraghaIcon name="cart" small white />
                Shop Our Hair Oils
              </Link>
              <Link
                href="/#benefits"
                prefetch={false}
                className="inline-flex items-center justify-center rounded-full border border-brand-primary/40 bg-white/70 px-6 py-3 text-base font-semibold text-brand-primary transition hover:border-brand-secondary hover:text-brand-secondary"
              >
                Explore Benefits
              </Link>
            </div>
            <div className="grid w-full grid-cols-3 divide-x divide-brand-primary/25 pt-1 text-center text-xs font-medium leading-snug text-brand-primary/80 sm:text-sm">
              <div className="flex flex-col items-center gap-1 px-1 sm:px-3">
                <PraghaIcon name="leaf" small />
                <span>Natural Ingredients</span>
              </div>
              <div className="flex flex-col items-center gap-1 px-1 sm:px-3">
                <PraghaIcon name="drop" small />
                <span>Cold-Pressed Oils</span>
              </div>
              <div className="flex flex-col items-center gap-1 px-1 sm:px-3">
                <PraghaIcon name="flask" small />
                <span>No Harmful Additives</span>
              </div>
            </div>
          </FadeInSection>
        </div>
      </div>
    </section>
  );
};

export default Hero;
