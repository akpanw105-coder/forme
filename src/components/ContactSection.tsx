import { MapPin, MessageSquare } from "lucide-react";

export function ContactSection() {
  return (
    <section id="contact" className="bg-light-surface-container-low">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-10 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-stretch">
        <div className="lg:col-span-5 flex flex-col justify-between gap-6 md:gap-8">
          <div className="flex flex-col gap-3">
            <span className="font-label text-[12px] leading-[16px] tracking-widest font-semibold text-light-secondary uppercase">
              Visit Us
            </span>
            <h2 className="font-headline text-[28px] leading-[32px] tracking-[-0.5px] md:text-[44px] md:leading-[48px] md:tracking-[-0.8px] font-bold text-light-on-surface">
              Los Angeles Studio
            </h2>
            <p className="font-body text-[14px] leading-[22px] md:text-[16px] md:leading-[26px] text-light-on-surface-variant text-pretty">
              Walk-ins welcome when chairs are open. Message us directly on WhatsApp for same-day availability.
            </p>
          </div>

          <div className="flex flex-col gap-5 md:gap-6 border-t border-light-outline-variant pt-5 md:pt-6">
            <div className="flex flex-col gap-1">
              <span className="font-label text-[12px] leading-[16px] tracking-[0.4px] font-semibold text-light-secondary uppercase">
                Location
              </span>
              <span className="font-title text-[16px] leading-[24px] font-semibold text-light-on-surface">
                Los Angeles, California (Location Placeholder)
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-label text-[12px] leading-[16px] tracking-[0.4px] font-semibold text-light-secondary uppercase">
                Phone
              </span>
              <span className="font-mono text-[14px] leading-[20px] font-medium text-light-on-surface tabular-nums">
                (310) 555-0199
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-label text-[12px] leading-[16px] tracking-[0.4px] font-semibold text-light-secondary uppercase">
                Opening Hours
              </span>
              <span className="font-body text-[14px] leading-[22px] text-light-on-surface-variant">
                Tue – Sat: 9:00 AM – 7:00 PM · Sun: 10:00 AM – 5:00 PM · Mon: Closed
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 md:gap-4">
            <a
              href="#booking"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-light-primary text-light-on-primary rounded font-label text-[14px] leading-[20px] tracking-[0.2px] font-semibold transition-colors duration-150 ease-out hover:bg-charcoal"
            >
              <MessageSquare className="w-4 h-4" aria-hidden="true" />
              <span>Message on WhatsApp</span>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-transparent text-light-on-surface border border-light-outline-variant rounded font-label text-[14px] leading-[20px] tracking-[0.2px] font-semibold transition-colors duration-150 ease-out hover:bg-light-surface-container-high hover:border-light-primary"
            >
              <span>Instagram @formebarber.la</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="h-full min-h-[280px] md:min-h-[360px] bg-[#141414] text-[#f5f3ef] border border-light-outline-variant rounded p-6 md:p-8 flex flex-col justify-between relative overflow-hidden">
            {/* Subtle dark Los Angeles street-grid & arterial map graphic */}
            <svg
              aria-hidden="true"
              viewBox="0 0 800 500"
              preserveAspectRatio="xMidYMid slice"
              className="absolute inset-0 w-full h-full pointer-events-none opacity-35"
            >
              <defs>
                <pattern
                  id="la-grid"
                  width="48"
                  height="48"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M 48 0 L 0 0 0 48"
                    fill="none"
                    stroke="#2b2b2b"
                    strokeWidth="1"
                  />
                </pattern>
              </defs>
              <rect width="800" height="500" fill="url(#la-grid)" />
              {/* Major arterial roads */}
              <path
                d="M -20 140 Q 220 130 400 220 T 820 260"
                fill="none"
                stroke="#3a3a3a"
                strokeWidth="2.5"
              />
              <path
                d="M 110 -20 L 260 520"
                fill="none"
                stroke="#333333"
                strokeWidth="2"
              />
              <path
                d="M 520 -20 Q 490 210 560 520"
                fill="none"
                stroke="#333333"
                strokeWidth="2"
              />
              <path
                d="M -20 350 Q 320 310 820 380"
                fill="none"
                stroke="#2e2e2e"
                strokeWidth="1.5"
              />
              {/* Muted gold accent route */}
              <path
                d="M 180 480 Q 340 300 400 250 T 680 70"
                fill="none"
                stroke="#c5a46d"
                strokeWidth="1.5"
                strokeOpacity="0.45"
                strokeDasharray="4 6"
              />
            </svg>

            {/* Subtle radial vignette */}
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_25%,rgba(14,14,14,0.85)_100%)]"
            />

            <div className="relative z-10 flex items-center justify-between gap-2">
              <span className="font-mono text-[12px] leading-[16px] tracking-[0.2px] font-medium text-[#a8a29e] uppercase">
                34.0522° N, 118.2437° W
              </span>
              <span className="px-3 py-1 bg-[#1f1f1f]/90 border border-[#333333] rounded font-label text-[12px] leading-[16px] tracking-[0.4px] font-semibold text-[#c5a46d]">
                Los Angeles, CA
              </span>
            </div>

            <div className="relative z-10 my-auto flex flex-col items-center text-center gap-3 py-8 md:py-12">
              <div className="relative flex items-center justify-center">
                <span
                  aria-hidden="true"
                  className="absolute w-16 h-16 rounded-full border border-[#c5a46d]/30"
                />
                <div className="w-12 h-12 rounded-full bg-[#1f1f1f] border border-[#c5a46d]/60 text-[#c5a46d] flex items-center justify-center shadow-lg">
                  <MapPin className="w-5 h-5" aria-hidden="true" />
                </div>
              </div>
              <span className="font-headline text-[24px] md:text-[32px] leading-[36px] tracking-[-0.4px] font-bold text-[#f5f3ef] uppercase">
                FORME Barbershop
              </span>
              <span className="font-body text-[14px] leading-[22px] text-[#c7c2ba]">
                Los Angeles, California
              </span>
            </div>

            <div className="relative z-10 flex items-center justify-between border-t border-[#2c2c2c] pt-4">
              <span className="font-body text-[13px] leading-[20px] text-[#a8a29e]">
                Los Angeles Studio
              </span>
              <span className="font-mono text-[12px] leading-[16px] tracking-[0.2px] font-medium text-[#f5f3ef]">
                LA, CA
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
