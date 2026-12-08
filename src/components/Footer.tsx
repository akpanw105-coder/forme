import { siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer className="bg-light-primary text-light-on-primary">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 md:py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 md:gap-8">
        <div className="flex flex-col gap-2">
          <span className="font-display text-[22px] md:text-[26px] leading-none font-bold tracking-[0.18em] uppercase text-light-on-primary">
            FORME
          </span>
          <span className="font-body text-[14px] leading-[22px] text-light-on-primary-container">
            GOOD CUTS. NO COMPROMISE. · Los Angeles, CA
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-4 md:gap-8">
          <span className="font-mono text-[12px] leading-[16px] tracking-[0.2px] font-medium text-light-on-primary-container tabular-nums">
            Tue–Sat 9AM–7PM · Sun 10AM–5PM
          </span>
          <span className="font-mono text-[12px] leading-[16px] tracking-[0.2px] font-medium text-light-on-primary-container tabular-nums">
            (310) 555-0199
          </span>
          <a
            href="#contact"
            className="font-label text-[12px] leading-[16px] tracking-[0.4px] font-semibold text-light-on-primary hover:underline"
          >
            Instagram
          </a>
          <a
            href="#booking"
            className="font-label text-[12px] leading-[16px] tracking-[0.4px] font-semibold text-light-on-primary hover:underline"
          >
            WhatsApp
          </a>
        </div>
      </div>
    </footer>
  );
}
