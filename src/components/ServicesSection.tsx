export interface ServiceItem {
  name: string;
  price: string;
  duration: string;
  description: string;
  optionValue: string;
}

export const SERVICES: ServiceItem[] = [
  {
    name: "Classic Haircut",
    price: "₦5,000",
    duration: "45 min",
    description:
      "Tailored scissor and clipper cut finished with a straight-razor neck shave and natural styling.",
    optionValue: "Classic Haircut (₦5,000 · 45 min)",
  },
  {
    name: "Low Fade",
    price: "₦6,000",
    duration: "45 min",
    description:
      "Subtle, seamless taper starting low around the ear and neckline while keeping weight and texture on top.",
    optionValue: "Low Fade (₦6,000 · 45 min)",
  },
  {
    name: "Mid Fade",
    price: "₦6,000",
    duration: "45 min",
    description:
      "Balanced mid-temple blend offering crisp contrast on the sides with versatile length through the crown.",
    optionValue: "Mid Fade (₦6,000 · 45 min)",
  },
  {
    name: "High Fade",
    price: "₦6,000",
    duration: "45 min",
    description:
      "Sharp, elevated fade with tight sides and clean hairline definition for a bold, structured silhouette.",
    optionValue: "High Fade (₦6,000 · 45 min)",
  },
  {
    name: "Skin Fade",
    price: "₦7,000",
    duration: "50 min",
    description:
      "Zero-foil shaver transition blended smoothly into scissor-crafted length with crisp detailing.",
    optionValue: "Skin Fade (₦7,000 · 50 min)",
  },
  {
    name: "Haircut & Beard Trim",
    price: "₦8,000",
    duration: "60 min",
    description:
      "Full haircut or fade paired with beard sculpting, razor line-up, and soothing balm finish.",
    optionValue: "Haircut & Beard Trim (₦8,000 · 60 min)",
  },
  {
    name: "Beard Grooming",
    price: "₦3,000",
    duration: "30 min",
    description:
      "Precision shaping, cheek and neck straight-razor detailing, hot towel steam, and conditioning oil.",
    optionValue: "Beard Grooming (₦3,000 · 30 min)",
  },
  {
    name: "Kids Haircut",
    price: "₦4,000",
    duration: "30 min",
    description:
      "Patient, clean scissor or clipper cut for ages 12 and under, styled for everyday comfort.",
    optionValue: "Kids Haircut (₦4,000 · 30 min)",
  },
];

interface ServicesSectionProps {
  onSelectService?: (serviceOption: string) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section id="services" className="border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-10 md:py-20 flex flex-col gap-6 md:gap-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 md:gap-6">
          <div className="flex flex-col gap-2 md:gap-3">
            <span className="font-label text-[12px] leading-[16px] tracking-widest font-semibold text-light-secondary uppercase">
              Menu
            </span>
            <h2 className="font-headline text-[28px] leading-[32px] tracking-[-0.5px] md:text-[44px] md:leading-[48px] md:tracking-[-0.8px] font-bold text-light-on-surface">
              Grooming Services
            </h2>
          </div>
          <p className="font-body text-[14px] leading-[22px] text-light-on-surface-variant max-w-md text-pretty">
            Select any service below to prefill your appointment request. All cuts include a hot towel finish.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 items-stretch">
          {SERVICES.map((service) => (
            <article
              key={service.name}
              className="h-full flex flex-col justify-between gap-4 md:gap-5 p-5 md:p-6 bg-light-surface-container-lowest border border-light-outline-variant rounded transition-colors duration-150 ease-out hover:border-light-primary"
            >
              <div className="flex flex-col gap-2.5 md:gap-3">
                <header className="flex items-baseline justify-between gap-3">
                  <h3 className="font-title text-[20px] leading-[28px] tracking-[-0.2px] font-semibold text-light-on-surface">
                    {service.name}
                  </h3>
                  <span className="font-mono text-[14px] leading-[20px] font-medium text-light-on-surface tabular-nums shrink-0">
                    {service.price}
                  </span>
                </header>
                <p className="font-body text-[14px] leading-[22px] text-light-on-surface-variant text-pretty">
                  {service.description}
                </p>
              </div>
              <footer className="flex items-center justify-between gap-3 pt-3 md:pt-4 border-t border-light-outline-variant">
                <span className="font-mono text-[12px] leading-[16px] tracking-[0.2px] font-medium text-light-on-surface-variant tabular-nums">
                  {service.duration}
                </span>
                <a
                  href="#booking"
                  onClick={() => onSelectService?.(service.optionValue)}
                  className="inline-flex items-center justify-center px-4 py-2 bg-transparent text-light-on-surface border border-light-outline-variant rounded font-label text-[12px] leading-[16px] tracking-[0.4px] font-semibold transition-colors duration-150 ease-out hover:bg-light-primary hover:text-light-on-primary hover:border-light-primary"
                >
                  Select Service
                </a>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
