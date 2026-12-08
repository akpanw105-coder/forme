"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, ExternalLink, Info, MessageSquare } from "lucide-react";
import { SERVICES } from "./ServicesSection";
import { isWhatsAppConfigured, siteConfig } from "@/config/site";
import {
  buildWhatsAppUrl,
  formatWhatsAppBookingMessage,
  validateBookingForm,
  type BookingValidationErrors,
} from "@/lib/booking";

const TIME_SLOTS = [
  "10:00 AM",
  "11:30 AM",
  "1:00 PM",
  "2:30 PM",
  "4:00 PM",
  "5:30 PM",
];

const BARBERS = [
  "Any Available Barber",
  "Julian Reyes",
  "Devon Brooks",
  "Mateo Silva",
];

interface BookingSectionProps {
  selectedService: string;
  onServiceChange: (service: string) => void;
}

export function BookingSection({
  selectedService,
  onServiceChange,
}: BookingSectionProps) {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [preferredDate, setPreferredDate] = useState("");
  const [preferredBarber, setPreferredBarber] = useState(BARBERS[0]);
  const [selectedTime, setSelectedTime] = useState("");
  const [notes, setNotes] = useState("");

  const [errors, setErrors] = useState<BookingValidationErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [configError, setConfigError] = useState("");
  const [popupBlocked, setPopupBlocked] = useState(false);
  const [submissionResult, setSubmissionResult] = useState<{
    message: string;
    whatsappUrl: string;
  } | null>(null);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (isSubmitting) return;

    setConfigError("");
    setPopupBlocked(false);

    const formData = {
      fullName,
      phone,
      service: selectedService,
      barber: preferredBarber,
      date: preferredDate,
      time: selectedTime,
      notes,
    };

    const validationErrors = validateBookingForm(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    if (!isWhatsAppConfigured(siteConfig.whatsappNumber)) {
      setConfigError(
        "WhatsApp booking is not configured yet. Please set NEXT_PUBLIC_WHATSAPP_NUMBER in your environment or update siteConfig.whatsappNumber."
      );
      return;
    }

    setIsSubmitting(true);

    const message = formatWhatsAppBookingMessage(formData);
    const whatsappUrl = buildWhatsAppUrl(siteConfig.whatsappNumber, message);

    const openedWindow = window.open(
      whatsappUrl,
      "_blank",
      "noopener,noreferrer"
    );

    if (!openedWindow) {
      setPopupBlocked(true);
    }

    setSubmissionResult({ message, whatsappUrl });
    setTimeout(() => setIsSubmitting(false), 1000);
  }

  return (
    <section id="booking" className="border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-10 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
        <div className="lg:col-span-5 flex flex-col gap-4 md:gap-6">
          <span className="font-label text-[12px] leading-[16px] tracking-widest font-semibold text-light-secondary uppercase">
            Appointments
          </span>
          <h2 className="font-headline text-[28px] leading-[32px] tracking-[-0.5px] md:text-[44px] md:leading-[48px] md:tracking-[-0.8px] font-bold text-light-on-surface text-balance">
            Request Your Chair
          </h2>
          <p className="font-body text-[14px] leading-[22px] md:text-[16px] md:leading-[26px] text-light-on-surface-variant max-w-prose text-pretty">
            No account or deposit required. Fill in your preferred service and time—submitting opens WhatsApp with your details prefilled so our front desk can confirm your slot.
          </p>
          <div className="p-4 md:p-5 bg-light-secondary-container border border-light-outline-variant rounded flex items-start gap-3">
            <Info
              className="w-5 h-5 text-light-on-secondary-container shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <p className="font-body text-[14px] leading-[22px] text-light-on-secondary-container text-pretty">
              All submissions are appointment requests and require confirmation from the barbershop via WhatsApp.
            </p>
          </div>
        </div>

        <div className="lg:col-span-7">
          <form
            id="booking-form"
            onSubmit={handleSubmit}
            noValidate
            className="p-5 md:p-8 bg-light-surface-container-lowest border border-light-outline-variant rounded flex flex-col gap-5 md:gap-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
              <label className="flex flex-col gap-1.5 w-full">
                <span className="font-label text-[12px] leading-[16px] tracking-[0.4px] font-semibold text-light-on-surface">
                  Full name *
                </span>
                <input
                  id="full-name"
                  name="fullName"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    if (errors.fullName) {
                      setErrors((prev) => ({ ...prev, fullName: undefined }));
                    }
                  }}
                  aria-invalid={Boolean(errors.fullName)}
                  aria-describedby={errors.fullName ? "full-name-error" : undefined}
                  placeholder="Marcus Vance"
                  className="w-full px-3.5 py-2.5 bg-light-surface-container-lowest text-light-on-surface placeholder:text-light-on-surface-variant border border-light-outline-variant rounded font-body text-[14px] leading-[22px] focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                />
                {errors.fullName && (
                  <span
                    id="full-name-error"
                    role="alert"
                    className="font-body text-[13px] leading-[18px] text-light-error"
                  >
                    {errors.fullName}
                  </span>
                )}
              </label>

              <label className="flex flex-col gap-1.5 w-full">
                <span className="font-label text-[12px] leading-[16px] tracking-[0.4px] font-semibold text-light-on-surface">
                  Phone number *
                </span>
                <input
                  id="phone-number"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  required
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (errors.phone) {
                      setErrors((prev) => ({ ...prev, phone: undefined }));
                    }
                  }}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? "phone-error" : undefined}
                  placeholder="(310) 555-0142"
                  className="w-full px-3.5 py-2.5 bg-light-surface-container-lowest text-light-on-surface placeholder:text-light-on-surface-variant border border-light-outline-variant rounded font-body text-[14px] leading-[22px] focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                />
                {errors.phone && (
                  <span
                    id="phone-error"
                    role="alert"
                    className="font-body text-[13px] leading-[18px] text-light-error"
                  >
                    {errors.phone}
                  </span>
                )}
              </label>
            </div>

            <label className="flex flex-col gap-1.5 w-full">
              <span className="font-label text-[12px] leading-[16px] tracking-[0.4px] font-semibold text-light-on-surface">
                Selected service *
              </span>
              <select
                id="selected-service"
                name="service"
                required
                value={selectedService}
                onChange={(e) => {
                  onServiceChange(e.target.value);
                  if (errors.service) {
                    setErrors((prev) => ({ ...prev, service: undefined }));
                  }
                }}
                aria-invalid={Boolean(errors.service)}
                aria-describedby={errors.service ? "service-error" : undefined}
                className="w-full px-3.5 py-2.5 bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant rounded font-body text-[14px] leading-[22px] focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              >
                <option value="" disabled>
                  Choose a service
                </option>
                {SERVICES.map((service) => (
                  <option key={service.optionValue} value={service.optionValue}>
                    {service.optionValue}
                  </option>
                ))}
              </select>
              {errors.service && (
                <span
                  id="service-error"
                  role="alert"
                  className="font-body text-[13px] leading-[18px] text-light-error"
                >
                  {errors.service}
                </span>
              )}
            </label>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
              <label className="flex flex-col gap-1.5 w-full">
                <span className="font-label text-[12px] leading-[16px] tracking-[0.4px] font-semibold text-light-on-surface">
                  Preferred date *
                </span>
                <input
                  id="preferred-date"
                  name="date"
                  type="date"
                  ref={(el) => {
                    if (el) {
                      el.min = new Date().toISOString().split("T")[0];
                    }
                  }}
                  required
                  value={preferredDate}
                  onChange={(e) => {
                    setPreferredDate(e.target.value);
                    if (errors.date) {
                      setErrors((prev) => ({ ...prev, date: undefined }));
                    }
                  }}
                  aria-invalid={Boolean(errors.date)}
                  aria-describedby={errors.date ? "date-error" : undefined}
                  className="w-full px-3.5 py-2.5 bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant rounded font-body text-[14px] leading-[22px] focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                />
                {errors.date && (
                  <span
                    id="date-error"
                    role="alert"
                    className="font-body text-[13px] leading-[18px] text-light-error"
                  >
                    {errors.date}
                  </span>
                )}
              </label>

              <label className="flex flex-col gap-1.5 w-full">
                <span className="font-label text-[12px] leading-[16px] tracking-[0.4px] font-semibold text-light-on-surface">
                  Preferred barber
                </span>
                <select
                  id="preferred-barber"
                  name="barber"
                  value={preferredBarber}
                  onChange={(e) => setPreferredBarber(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant rounded font-body text-[14px] leading-[22px] focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                >
                  {BARBERS.map((barber) => (
                    <option key={barber} value={barber}>
                      {barber}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="flex flex-col gap-2">
              <span className="font-label text-[12px] leading-[16px] tracking-[0.4px] font-semibold text-light-on-surface">
                Preferred appointment time *
              </span>
              <div
                role="group"
                aria-label="Preferred appointment time"
                className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2.5"
              >
                {TIME_SLOTS.map((slot) => {
                  const isSelected = selectedTime === slot;
                  return (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => {
                        setSelectedTime(slot);
                        if (errors.time) {
                          setErrors((prev) => ({ ...prev, time: undefined }));
                        }
                      }}
                      aria-pressed={isSelected}
                      className={`px-3 py-2.5 border rounded font-mono text-[12px] leading-[16px] tracking-[0.2px] font-medium transition-colors duration-150 ease-out ${
                        isSelected
                          ? "bg-light-primary text-light-on-primary border-light-primary"
                          : "bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant hover:border-light-primary"
                      }`}
                    >
                      {slot}
                    </button>
                  );
                })}
              </div>
              {errors.time && (
                <span
                  id="time-error"
                  role="alert"
                  className="font-body text-[13px] leading-[18px] text-light-error"
                >
                  {errors.time}
                </span>
              )}
            </div>

            <label className="flex flex-col gap-1.5 w-full">
              <span className="font-label text-[12px] leading-[16px] tracking-[0.4px] font-semibold text-light-on-surface">
                Additional notes
              </span>
              <textarea
                id="additional-notes"
                name="notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Guard preference, styling notes, or questions..."
                className="w-full px-3.5 py-2.5 bg-light-surface-container-lowest text-light-on-surface placeholder:text-light-on-surface-variant border border-light-outline-variant rounded font-body text-[14px] leading-[22px] focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              />
            </label>

            {configError && (
              <div
                role="alert"
                className="p-4 bg-light-error-container border border-light-error rounded font-body text-[14px] leading-[22px] text-light-on-error-container"
              >
                {configError}
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 bg-light-primary text-light-on-primary rounded font-label text-[14px] leading-[20px] tracking-[0.2px] font-semibold transition-colors duration-150 ease-out hover:bg-charcoal disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <MessageSquare className="w-4 h-4" aria-hidden="true" />
              <span>
                {isSubmitting ? "Opening WhatsApp..." : "Submit Appointment Request"}
              </span>
            </button>

            {submissionResult && (
              <div
                aria-live="polite"
                className="p-5 bg-light-surface-container-low border border-light-outline-variant rounded flex flex-col gap-3"
              >
                <div className="flex items-center gap-2 text-success">
                  <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className="font-title text-[16px] leading-[24px] font-semibold">
                    {popupBlocked
                      ? "WhatsApp Link Ready — Please Send Your Message"
                      : "Opening WhatsApp — Please Send Your Message"}
                  </span>
                </div>

                <p className="font-body text-[14px] leading-[22px] text-light-on-surface-variant">
                  {popupBlocked
                    ? "Your browser blocked the automatic popup. Use the link below to open WhatsApp and send your appointment request."
                    : "WhatsApp is opening with your appointment details prefilled. Review and send the message in WhatsApp to complete your request."}
                </p>

                <p className="p-3 bg-light-secondary-container border border-light-outline-variant rounded font-body text-[14px] leading-[22px] text-light-on-secondary-container">
                  Your appointment is not confirmed until our team reviews your request and confirms your booking.
                </p>

                <p className="font-mono text-[12px] leading-[18px] text-light-on-surface-variant whitespace-pre-line">
                  {submissionResult.message}
                </p>

                <a
                  href={submissionResult.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-label text-[14px] leading-[20px] font-semibold text-light-on-surface underline"
                >
                  <span>Open WhatsApp Conversation</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
