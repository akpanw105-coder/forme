export interface BookingFormData {
  fullName: string;
  phone: string;
  service: string;
  barber: string;
  date: string;
  time: string;
  notes: string;
}

export interface BookingValidationErrors {
  fullName?: string;
  phone?: string;
  service?: string;
  date?: string;
  time?: string;
}

export function validateBookingForm(
  data: BookingFormData
): BookingValidationErrors {
  const errors: BookingValidationErrors = {};

  if (!data.fullName.trim()) {
    errors.fullName = "Please enter your full name.";
  }

  const phoneDigits = data.phone.replace(/\D/g, "");
  if (phoneDigits.length < 7) {
    errors.phone = "Please enter a valid phone number.";
  }

  if (!data.service.trim()) {
    errors.service = "Please select a grooming service.";
  }

  if (!data.date.trim()) {
    errors.date = "Please choose a preferred date.";
  } else {
    const today = new Date().toISOString().split("T")[0];
    if (data.date < today) {
      errors.date = "Please choose today or a future date.";
    }
  }

  if (!data.time.trim()) {
    errors.time = "Please pick a preferred time slot.";
  }

  return errors;
}

export function formatWhatsAppBookingMessage(data: BookingFormData): string {
  const lines = [
    "Hello FORME Barbershop, I'd like to request an appointment:",
    "",
    `Name: ${data.fullName.trim()}`,
    `Phone: ${data.phone.trim()}`,
    `Service: ${data.service}`,
    `Preferred Barber: ${data.barber}`,
    `Preferred Date: ${data.date}`,
    `Preferred Time: ${data.time}`,
  ];

  if (data.notes.trim()) {
    lines.push(`Additional Notes: ${data.notes.trim()}`);
  }

  lines.push(
    "",
    "Please let me know if this slot is available. Thank you!"
  );

  return lines.join("\n");
}

export function buildWhatsAppUrl(phoneNumber: string, message: string): string {
  const cleanDigits = phoneNumber.replace(/\D/g, "");
  return `https://wa.me/${cleanDigits}?text=${encodeURIComponent(message)}`;
}
