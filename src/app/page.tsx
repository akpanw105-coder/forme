"use client";

import { useState } from "react";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { GallerySection } from "@/components/GallerySection";
import { ServicesSection } from "@/components/ServicesSection";
import { AboutSection } from "@/components/AboutSection";
import { BookingSection } from "@/components/BookingSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  const [selectedService, setSelectedService] = useState("");

  return (
    <>
      <Header />
      <main className="flex-1">
        <HeroSection />
        <GallerySection />
        <ServicesSection onSelectService={setSelectedService} />
        <AboutSection />
        <BookingSection
          selectedService={selectedService}
          onServiceChange={setSelectedService}
        />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
