import Image from "next/image";

const ABOUT_IMAGE = "/forme-assets/about-nigerian-barber.jpg";

export function AboutSection() {
  return (
    <section
      id="about"
      className="bg-light-surface-container-low border-b border-light-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-10 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center">
        <div className="lg:col-span-6">
          <div className="relative w-full h-64 md:h-[420px] overflow-hidden rounded border border-light-outline-variant bg-light-surface-container">
            <Image
              src={ABOUT_IMAGE}
              alt="Nigerian barber crafting a precision fade at FORME Barbershop in Lagos"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="lg:col-span-6 flex flex-col gap-5 md:gap-6">
          <span className="font-label text-[12px] leading-[16px] tracking-widest font-semibold text-light-secondary uppercase">
            About FORME
          </span>
          <h2 className="font-headline text-[28px] leading-[32px] tracking-[-0.5px] md:text-[44px] md:leading-[48px] md:tracking-[-0.8px] font-bold text-light-on-surface text-balance">
            Focused craft. Unhurried chairs.
          </h2>
          <p className="font-body text-[14px] leading-[22px] md:text-[16px] md:leading-[26px] text-light-on-surface-variant max-w-prose text-pretty">
            Founded in Lagos, FORME strips away the noise of traditional barbershops in favor of quiet focus and technical discipline. Every appointment is scheduled with enough time to get the blend, balance, and finish right—without rushing you out of the chair.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 pt-4 border-t border-light-outline-variant">
            <div className="flex flex-col gap-1">
              <span className="font-title text-[16px] leading-[24px] font-semibold text-light-on-surface">
                Clean Space
              </span>
              <span className="font-body text-[14px] leading-[22px] text-light-on-surface-variant">
                Hospital-grade tool sanitation between every guest.
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-title text-[16px] leading-[24px] font-semibold text-light-on-surface">
                Consistent Results
              </span>
              <span className="font-body text-[14px] leading-[22px] text-light-on-surface-variant">
                Notes kept on your preferred guard and finish.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
