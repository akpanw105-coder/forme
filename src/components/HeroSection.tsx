import Image from "next/image";
import { ArrowDown } from "lucide-react";

const HERO_IMAGE = "/forme-assets/hero-barber.jpeg";

export function HeroSection() {
  return (
    <section id="home" className="border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center">
        {/* Image appears first on mobile, right column on desktop */}
        <div className="order-1 lg:order-2 lg:col-span-7">
          <div className="relative w-full h-64 md:h-[540px] overflow-hidden rounded bg-light-surface-container-low border border-light-outline-variant">
            <Image
              src={HERO_IMAGE}
              alt="Barber crafting a precision fade at FORME Barbershop in Los Angeles"
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover"
              priority
            />
          </div>
        </div>

        <div className="order-2 lg:order-1 lg:col-span-5 flex flex-col gap-4 md:gap-6">
          <span className="font-label text-[12px] leading-[16px] tracking-widest font-semibold text-light-secondary uppercase">
            Los Angeles, California
          </span>
          <h1 className="font-display text-[32px] leading-[36px] tracking-[-0.75px] md:text-[64px] md:leading-[68px] md:tracking-[-1.5px] font-bold text-light-on-surface uppercase text-balance">
            GOOD CUTS. NO COMPROMISE.
          </h1>
          <p className="font-body text-[14px] leading-[22px] md:text-[16px] md:leading-[26px] text-light-on-surface-variant max-w-prose text-pretty">
            Precision cuts, clean fades and exceptional grooming. Your style starts here.
          </p>

          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 md:gap-4 pt-2">
            <a
              href="#booking"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 md:py-3 bg-light-primary text-light-on-primary rounded font-label text-[14px] leading-[20px] tracking-[0.2px] font-semibold transition-colors duration-150 ease-out hover:bg-charcoal"
            >
              <span>Book Your Appointment</span>
              <ArrowDown className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href="#services"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-transparent text-light-on-surface border border-light-outline-variant rounded font-label text-[14px] leading-[20px] tracking-[0.2px] font-semibold transition-colors duration-150 ease-out hover:bg-light-surface-container-high hover:border-light-primary"
            >
              <span>View Services</span>
            </a>
          </div>

          <div className="hidden md:grid grid-cols-3 gap-6 pt-6 border-t border-light-outline-variant">
            <div className="flex flex-col gap-1">
              <span className="font-mono text-[14px] leading-[20px] font-medium text-light-on-surface tabular-nums">
                Tue–Sun
              </span>
              <span className="font-body text-[14px] leading-[22px] text-light-on-surface-variant">
                Open 6 days
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-mono text-[14px] leading-[20px] font-medium text-light-on-surface tabular-nums">
                3 Barbers
              </span>
              <span className="font-body text-[14px] leading-[22px] text-light-on-surface-variant">
                Senior specialists
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-mono text-[14px] leading-[20px] font-medium text-light-on-surface tabular-nums">
                WhatsApp
              </span>
              <span className="font-body text-[14px] leading-[22px] text-light-on-surface-variant">
                Direct booking
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
