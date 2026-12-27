import Image from 'next/image';
import ContactForm from '@/components/ContactForm';
import FadeInSection from '@/components/FadeInSection';

const contactDetails = [
  {
    label: 'Email',
    value: 'praghaorganics@gmail.com',
    href: 'mailto:praghaorganics@gmail.com',
    icon: 'email',
    cardClass: 'bg-[#eaf4d7]',
    iconPosition: '-190px -17px',
  },
  {
    label: 'WhatsApp Chat',
    value: '+91 86104 37893',
    href: 'https://wa.me/918610437893',
    icon: 'whatsapp',
    cardClass: 'bg-[#ffedce]',
    iconPosition: '-249px -17px',
  },
];

const ContactSection = () => {
  return (
    <section id="contact" className="w-full bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-8">
          <FadeInSection
            as="div"
            className="relative isolate overflow-hidden rounded-[2rem] border border-[#f0d9ac] bg-gradient-to-br from-[#fff2d8] via-[#fffaf0] to-[#fff5e3] shadow-xl shadow-[#6a4c1d]/10 sm:rounded-[2.5rem]"
          >
          <svg
            className="pointer-events-none absolute inset-x-0 bottom-0 h-24 w-full sm:h-32"
            viewBox="0 0 1200 140"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d="M0 66C170 23 310 52 470 91c175 43 327 23 730-58v107H0Z" fill="#ffd27e" />
            <path d="M0 112c170-79 349-65 525-24 199 47 394 9 675-77v129H0Z" fill="#f59a16" />
            <path d="M450 140c237-74 407-27 750-118v118Z" fill="#185b2e" />
          </svg>

          <div className="relative z-10 grid grid-cols-1 items-center gap-2 px-5 pb-24 pt-8 sm:px-8 sm:pb-28 sm:pt-10 md:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] md:gap-0 md:px-10 lg:px-12">
            <div className="min-w-0">
              <h2 className="whitespace-nowrap font-heading text-[clamp(1.6rem,3vw,3rem)] font-bold leading-[1.05] tracking-tight text-[#123e27]">
                Reach us directly
              </h2>
              <div className="mt-3 h-1.5 w-36 -rotate-2 rounded-full bg-[#f59a16]" aria-hidden="true" />
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#44463c] sm:text-xl">
                Have a question, feedback, or need help? We&apos;re happy to hear from you!
              </p>

              <ul className="mt-7 space-y-3 sm:mt-8 sm:space-y-4">
                {contactDetails.map((detail) => (
                  <li
                    key={detail.label}
                    className={`flex min-w-0 items-center gap-3 rounded-3xl px-3 py-3 sm:gap-5 sm:px-5 sm:py-4 ${detail.cardClass}`}
                  >
                    <span
                      className="h-14 w-14 shrink-0 bg-no-repeat"
                      style={{
                        backgroundImage: "url('/CommunicationsIconSet.png')",
                        backgroundSize: '430px 287px',
                        backgroundPosition: detail.iconPosition,
                      }}
                      aria-hidden="true"
                    />
                    <span className="h-12 w-px shrink-0 bg-[#456348]/60 sm:h-14" aria-hidden="true" />
                    <span className="min-w-0">
                      <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-[#596152] sm:text-sm sm:tracking-[0.2em]">
                        {detail.label}
                      </span>
                      <a
                        href={detail.href}
                        className="mt-0.5 block whitespace-nowrap text-[clamp(0.72rem,1.2vw,1.1rem)] font-bold leading-tight text-[#123e27] transition hover:text-[#20713b] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#20713b]"
                        {...(detail.icon === 'whatsapp' ? { target: '_blank', rel: 'noreferrer' } : {})}
                      >
                        {detail.value}
                      </a>
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative mx-auto flex w-full max-w-[27rem] items-center justify-center lg:ml-auto lg:mr-0">
              <Image
                src="/CommunicationGraphic.png"
                alt="Phone showing WhatsApp and a message bubble, framed by green leaves"
                width={1536}
                height={1024}
                sizes="(max-width: 1023px) 70vw, 34vw"
                className="h-auto w-full object-contain"
              />
            </div>
          </div>
          </FadeInSection>

          <ContactForm heading="Send us a message" className="h-full" />
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
