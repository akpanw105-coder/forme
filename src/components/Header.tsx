"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/config/site";

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#services", label: "Services" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-light-surface border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 md:h-20 flex items-center justify-between gap-3 md:gap-8">
        <a
          href="#home"
          className="inline-flex items-center shrink-0"
          aria-label={siteConfig.name}
        >
          <span className="font-display text-[22px] md:text-[26px] leading-none font-bold tracking-[0.18em] uppercase text-light-on-surface">
            FORME
          </span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8"
        >
          {navLinks.map((link, index) => (
            <a
              key={link.href}
              href={link.href}
              className={`font-label text-[14px] leading-[20px] tracking-[0.2px] font-semibold transition-colors duration-150 ease-out ${
                index === 0
                  ? "text-light-on-surface hover:text-light-secondary"
                  : "text-light-on-surface-variant hover:text-light-on-surface"
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 md:gap-4">
          <a
            href="#booking"
            className="md:hidden inline-flex items-center justify-center px-4 py-2 bg-light-primary text-light-on-primary rounded font-label text-[12px] leading-[16px] tracking-[0.4px] font-semibold transition-colors duration-150 ease-out hover:bg-charcoal"
          >
            Book Now
          </a>
          <a
            href="#booking"
            className="hidden md:inline-flex items-center justify-center gap-2 px-6 py-3 bg-light-primary text-light-on-primary rounded font-label text-[14px] leading-[20px] tracking-[0.2px] font-semibold transition-colors duration-150 ease-out hover:bg-charcoal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            Book Appointment
          </a>
          <button
            type="button"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 bg-transparent text-light-on-surface border border-light-outline-variant rounded transition-colors duration-150 ease-out hover:bg-light-surface-container-high"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-light-outline-variant bg-light-surface-container-low px-4 py-4 flex flex-col gap-3"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 font-label text-[14px] leading-[20px] tracking-[0.2px] font-semibold text-light-on-surface"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
