import Image from 'next/image';
import FadeInSection from '@/components/FadeInSection';

const whatsappNumber = '918610437893';

type SizeOption = {
  volume: string;
  regularPrice: number;
  offerPrice: number;
};

type Product = {
  name: string;
  description: string;
  highlights: string[];
  sizes: SizeOption[];
};

const products: Product[] = [
  {
    name: 'Herbal Hair Oil',
    description:
      'A heritage blend of amla, bhringraj, and cold-pressed coconut oil that strengthens roots and boosts circulation for fuller growth.',
    highlights: ['Supports thicker, denser hair over time', 'Deeply nourishes scalp and roots', 'Infused over 72 hours for potent freshness'],
    sizes: [
      { volume: 'Pragha Herbal Hair Oil - 200 ml', regularPrice: 499, offerPrice: 399 },
      { volume: 'Pragha Herbal Hair Oil - 100 ml', regularPrice: 299, offerPrice: 199 },
    ],
  },
  {
    name: 'Poduthalai Hair Oil',
    description:
      'Formulated with poduthalai, neem, and peppermint to cool irritation, balance sebum, and keep dandruff in check.',
    highlights: ['Targets flakes and itchy scalp fast', 'Lightweight finish ideal for regular use', 'Herbal actives calm and purify the scalp'],
    sizes: [{ volume: 'Pragha Poduthalai Hair Oil - 100 ml', regularPrice: 249, offerPrice: 220 }],
  },
];

const faqs = [
  {
    question: 'What is Pragha Herbal Hair Oil made of?',
    answer:
      'It is crafted from pure coconut oil infused with farm-grown hibiscus, amla, curry leaves, bhringraj, neem, vetiver, rose petals, and henna—each hand-selected for freshness and purity.',
  },
  {
    question: 'Is Pragha Herbal Hair Oil suitable for all hair types?',
    answer:
      'Yes. The balanced herbal blend nourishes dry, oily, curly, straight, or chemically treated hair without leaving it greasy.',
  },
  {
    question: 'How often should I use Pragha Herbal Hair Oil?',
    answer:
      'Apply 2–3 times a week. Massage gently into the scalp, leave on for at least 1 hour—or overnight—and rinse with a mild herbal shampoo.',
  },
  {
    question: 'What are the main benefits of using Pragha Herbal Hair Oil?',
    answer:
      'Regular use helps reduce hair fall, promote natural black hair growth, control dandruff and dryness, strengthen roots, and restore shine and softness.',
  },
  {
    question: 'Does it contain any chemicals or preservatives?',
    answer:
      'No. It is 100% natural with zero mineral oil, parabens, or synthetic fragrance—each bottle is made to ensure purity and safety.',
  },
  {
    question: 'Can children or elderly people use this oil?',
    answer:
      'Yes. The edible-grade coconut oil base and Ayurvedic herbs make it gentle and safe for all age groups.',
  },
  {
    question: 'How long will it take to see visible results?',
    answer:
      'Most users notice reduced hair fall and better texture within 3–4 weeks; continue for 8–12 weeks for regrowth and luminous shine.',
  },
  {
    question: 'How should I store Pragha Herbal Hair Oil?',
    answer:
      'Keep it in a cool, dry place away from direct sunlight. Minor colour or aroma variations are normal and indicate the absence of artificial stabilisers.',
  },
  {
    question: 'How long does delivery take after placing an order?',
    answer:
      'Orders are processed within 24 hours and delivered in 3–7 business days depending on location—rural areas may take slightly longer.',
  },
  {
    question: 'Do you offer free shipping?',
    answer:
      'Yes, all orders qualify for free shipping across India.',
  },
  {
    question: 'How can I track my order?',
    answer:
      'Once dispatched, you receive a tracking number by email or SMS to monitor real-time updates from our courier partner.',
  },
  {
    question: 'Do you ship outside India?',
    answer:
      'International shipping is coming soon—we currently deliver within India only. Follow our website or Instagram for updates.',
  },
];

const WhatsAppIcon = () => (
  <svg className="h-5 w-5" viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
    <path d="M16.001 3.2c-7.072 0-12.8 5.728-12.8 12.8 0 2.256.592 4.464 1.712 6.4L3.2 28.8l6.576-1.664a12.71 12.71 0 0 0 6.224 1.6c7.072 0 12.8-5.728 12.8-12.8 0-7.072-5.728-12.736-12.8-12.736Zm0 23.296a10.42 10.42 0 0 1-5.312-1.456l-.384-.224-3.904.992 1.04-3.808-.224-.4a10.357 10.357 0 0 1-1.536-5.376c0-5.728 4.672-10.4 10.4-10.4 5.728 0 10.4 4.672 10.4 10.4-.032 5.728-4.704 10.272-10.48 10.272Zm6.064-7.776c-.336-.176-1.968-.976-2.272-1.088-.304-.112-.528-.176-.752.176-.224.352-.864 1.088-1.056 1.312-.192.224-.384.256-.72.08-.336-.176-1.424-.52-2.72-1.664-1.008-.896-1.68-2-1.872-2.336-.192-.336-.016-.512.144-.688.144-.144.336-.4.512-.608.176-.208.24-.352.368-.592.128-.24.064-.448-.032-.624-.096-.176-.752-1.808-1.04-2.488-.272-.656-.544-.56-.752-.576-.192-.016-.416-.016-.64-.016a1.232 1.232 0 0 0-.896.416c-.304.336-1.152 1.12-1.152 2.72s1.184 3.168 1.344 3.392c.16.224 2.32 3.552 5.616 4.976.784.336 1.392.544 1.872.704.784.24 1.504.208 2.064.128.64-.096 1.968-.8 2.24-1.6.272-.8.272-1.488.192-1.6-.08-.144-.304-.224-.64-.4Z" />
  </svg>
);

const BenefitSprite = ({ index }: { index: number }) => (
  <span
    aria-hidden="true"
    className="h-10 w-10 shrink-0 bg-no-repeat sm:h-12 sm:w-12"
    style={{
      backgroundImage: "url('/product-benefits-sprite.png')",
      backgroundSize: '100% 600%',
      backgroundPosition: `center ${index * 20}%`,
    }}
  />
);

const ProductShowcase = () => {
  return (
    <section id="products" className="w-full bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeInSection as="div" className="max-w-3xl">
          <span className="inline-flex items-center rounded-full bg-brand-secondary/20 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-brand-primary">
            Our Blends
          </span>
          <h2 className="mt-4 font-heading text-3xl sm:text-4xl text-brand-primary">
            Choose the ritual that fits your hair journey.
          </h2>
          <p className="mt-4 text-lg text-brand-primary/75">
            Crafted with raw botanicals and zero synthetics. Order via WhatsApp for concierge guidance and custom bundle offers.
          </p>
        </FadeInSection>

        <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {products.map((product) => {
            const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
              `Hi Pragha team! I would like to order the ${product.name}.`
            )}`;

            return (
              <FadeInSection
                key={product.name}
                as="article"
                className={
                  product.name === 'Herbal Hair Oil'
                    ? 'relative isolate flex h-full flex-col overflow-hidden rounded-[2rem] border border-[#a5c964] bg-[#f4f9d8] shadow-xl shadow-brand-primary/10'
                    : 'relative isolate flex h-full flex-col overflow-hidden rounded-[2rem] border border-[#e8a64e]/70 bg-[#fff8ef] shadow-xl shadow-amber-900/10'
                }
              >
                {product.name === 'Herbal Hair Oil' ? (
                  <div
                    className="relative isolate flex flex-1 flex-col overflow-hidden bg-gradient-to-br from-[#f2f8d3] via-[#fffef4] to-[#e9f4c0]"
                  >
                    <div className="pointer-events-none absolute -right-20 -top-16 h-44 w-64 rotate-12 rounded-[50%] bg-[#cbe58b]/55 blur-2xl" aria-hidden />
                    <Image
                      src="/RedOfferBanner.png"
                      alt="Limited offer"
                      width={1538}
                      height={1022}
                      className="absolute right-0 top-0 z-20 h-auto w-24 sm:w-32"
                    />
                    <div className="relative z-10 grid flex-1 grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] items-center gap-2 px-3 pb-4 pt-4 sm:gap-4 sm:px-5 sm:pb-5 sm:pt-5">
                      <div className="relative flex min-h-60 items-center justify-center sm:min-h-[25rem]">
                        <Image
                          src="/herbal-bottle-art.png"
                          alt="Pragha Herbal Hair Oil bottles with fresh botanicals"
                          width={665}
                          height={887}
                          sizes="(max-width: 640px) 42vw, (max-width: 1024px) 26vw, 20vw"
                          className="h-full max-h-[27rem] w-full object-contain object-center"
                        />
                      </div>

                      <div className="flex min-w-0 flex-col justify-center pb-2 pt-12 text-[#173d1d] sm:pb-4 sm:pt-16">
                        <h3 className="font-heading text-xl font-bold leading-[1.02] tracking-tight text-[#123e1e] sm:text-3xl lg:text-[2.1rem]">
                          Herbal Hair Oil
                        </h3>
                        <div className="mt-2 h-1 w-16 rounded-full bg-[#6d9e29] sm:mt-3 sm:w-20" aria-hidden />
                        <p className="mt-3 text-xs leading-relaxed text-[#263b24] sm:mt-4 sm:text-base sm:leading-6">
                          {product.description}
                        </p>
                        <ul className="mt-3 space-y-2 sm:mt-5 sm:space-y-3">
                          {product.highlights.map((highlight, index) => (
                            <li key={highlight} className="flex items-center gap-2 text-[11px] font-medium leading-snug text-[#1f3020] sm:gap-3 sm:text-sm">
                              <BenefitSprite index={index} />
                              <span>{highlight}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="relative z-10 px-3 pb-4 sm:px-4 sm:pb-5">
                      <div className="grid gap-2 sm:grid-cols-2">
                        {product.sizes.map((size) => (
                          <div key={size.volume} className="flex min-h-20 items-center justify-between gap-2 rounded-2xl border border-[#b5d875] bg-white/75 px-3 py-3 shadow-sm shadow-[#708e39]/10 sm:px-4">
                            <div className="min-w-0">
                              <p className="whitespace-nowrap text-[9px] font-medium leading-tight text-[#173922] sm:text-xs">Pragha Herbal Hair Oil</p>
                              <p className="mt-1 text-xl font-bold leading-none text-[#173922] sm:text-2xl">{size.volume.replace('Pragha Herbal Hair Oil - ', '')}</p>
                            </div>
                            <div className="shrink-0 border-l border-[#b5d875] pl-2 text-right sm:pl-3">
                              <p className="text-xs text-[#5b523c] line-through sm:text-sm">₹{size.regularPrice}</p>
                              <p className="mt-1 rounded-xl bg-[#205b20] px-2 py-1.5 text-lg font-bold leading-none text-white sm:px-3 sm:text-2xl">₹{size.offerPrice}</p>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="mt-4 flex justify-center">
                        <a
                          href={whatsappLink}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#205b20] px-4 py-3 text-center text-sm font-semibold text-white shadow-md shadow-[#254b19]/20 transition hover:bg-[#174a1a] focus:outline-none focus:ring-2 focus:ring-[#a5c964] focus:ring-offset-2 focus:ring-offset-[#f4f9d8] sm:py-4 sm:text-lg"
                        >
                          <WhatsAppIcon />
                          Order on WhatsApp
                        </a>
                      </div>
                    </div>
                  </div>
                ) : (
                  <>
                    <Image
                      src="/RedOfferBanner.png"
                      alt="Limited offer"
                      width={1538}
                      height={1022}
                      className="absolute right-0 top-0 z-20 h-auto w-24 sm:w-32"
                    />

                    <div className="relative grid flex-1 grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] gap-2 px-3 pb-5 pt-4 sm:gap-4 sm:px-5 sm:pb-6 sm:pt-5">
                      <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#f7c47b]/35 to-transparent" aria-hidden />
                      <div className="relative flex min-h-64 items-center justify-center sm:min-h-80">
                        <Image
                          src="/poduthalai-bottle-art.png"
                          alt="Pragha Poduthalai Hair Oil bottle with fresh herbs"
                          width={630}
                          height={1024}
                          sizes="(max-width: 640px) 38vw, (max-width: 1024px) 28vw, 20vw"
                          className="h-full max-h-[27rem] w-full object-contain object-center"
                        />
                      </div>

                      <div className="relative z-10 flex min-w-0 flex-col justify-center py-2 text-[#42200e] sm:py-4">
                        <h3 className="mt-12 font-heading text-[1.8rem] font-bold leading-[1.02] tracking-tight text-[#48200b] sm:mt-16 sm:text-4xl">
                          Poduthalai<br />Hair Oil
                        </h3>
                        <div className="mt-2 h-1 w-20 rounded-full bg-[#e87912] sm:mt-3" aria-hidden />
                        <p className="mt-3 text-xs leading-relaxed text-[#493a30] sm:mt-4 sm:text-base sm:leading-6">
                          {product.description}
                        </p>
                        <ul className="mt-3 space-y-2 sm:mt-5 sm:space-y-2.5">
                          {product.highlights.map((highlight, index) => (
                            <li key={highlight} className="flex items-center gap-2 rounded-xl bg-white/65 px-2 py-1.5 text-[11px] font-medium leading-snug text-[#493a30] sm:gap-3 sm:px-2.5 sm:py-2 sm:text-sm">
                              <BenefitSprite index={index + 3} />
                              <span>{highlight}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="relative z-10 px-3 pb-4 sm:px-5 sm:pb-5">
                      {product.sizes.map((size) => (
                        <div key={size.volume} className="flex min-h-16 items-center justify-between gap-2 rounded-2xl border border-[#e8a64e] bg-white/85 px-3 py-3 shadow-sm sm:min-h-[4.5rem] sm:px-4">
                          <span className="min-w-0 text-xs font-semibold leading-tight text-[#48200b] sm:text-base">{size.volume}</span>
                          <div className="flex shrink-0 items-center gap-2 border-l border-[#e8a64e] pl-2 sm:gap-3 sm:pl-4">
                            <span className="text-xs text-stone-500 line-through sm:text-sm">₹{size.regularPrice}</span>
                            <span className="rounded-lg bg-[#e8750b] px-2.5 py-1.5 text-lg font-bold leading-none text-white shadow-sm sm:px-4 sm:text-2xl">₹{size.offerPrice}</span>
                          </div>
                        </div>
                      ))}

                      <a
                        href={whatsappLink}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#ef7a0a] to-[#c94c06] px-4 py-3 text-sm font-semibold text-white shadow-md shadow-orange-900/15 transition hover:brightness-105 focus:outline-none focus:ring-2 focus:ring-[#f4a44e] focus:ring-offset-2 focus:ring-offset-[#fff8ef] sm:mt-4 sm:text-base"
                      >
                        <WhatsAppIcon />
                        Order on WhatsApp
                      </a>
                    </div>
                  </>
                )}
              </FadeInSection>
            );
          })}
        </div>

        <FadeInSection as="p" className="mt-10 text-sm text-brand-primary/60">
          Prices include shipping. Orders are prepared fresh and delivered within 5–7 working days across India.
        </FadeInSection>

        <FadeInSection
          as="section"
          id="faq"
          className="mt-16 scroll-mt-32 rounded-3xl bg-surface p-8 shadow-sm"
        >
          <h3 className="font-heading text-2xl text-brand-primary">Frequently Asked Questions</h3>
          <dl className="mt-8 space-y-6">
            {faqs.map((faq) => (
              <div key={faq.question} className="rounded-2xl border border-brand-primary/10 bg-white/90 px-5 py-4 shadow-sm">
                <dt className="font-heading text-lg text-brand-primary">{faq.question}</dt>
                <dd className="mt-2 text-sm text-brand-primary/75">{faq.answer}</dd>
              </div>
            ))}
          </dl>
        </FadeInSection>
      </div>
    </section>
  );
};

export default ProductShowcase;
