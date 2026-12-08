import { NextResponse } from "next/server";
import { SERVICES } from "@/components/ServicesSection";

interface ChatRequestBody {
  message?: string;
}

interface QuickAction {
  label: string;
  type: "booking" | "whatsapp";
}

interface ChatResponseBody {
  reply: string;
  quickActions?: QuickAction[];
}

const SHOP_INFO = {
  name: "FORME Barbershop",
  location: "Los Angeles, California",
  phone: "(310) 555-0199",
  hours: "Tue – Sat: 9:00 AM – 7:00 PM · Sun: 10:00 AM – 5:00 PM · Mon: Closed",
  instagram: "@formebarber.la",
  barbers: ["Any Available Barber", "Julian Reyes", "Devon Brooks", "Mateo Silva"],
  timeSlots: ["10:00 AM", "11:30 AM", "1:00 PM", "2:30 PM", "4:00 PM", "5:30 PM"],
};

function formatServicesList(): string {
  return SERVICES.map(
    (s) => `• ${s.name} — ${s.price} (${s.duration})`
  ).join("\n");
}

function findMatchingService(query: string) {
  const q = query.toLowerCase();
  return SERVICES.find((s) => q.includes(s.name.toLowerCase()));
}

async function forwardLeadToZapier(message: string): Promise<boolean> {
  const webhookUrl = process.env.ZAPIER_WEBHOOK_URL;
  if (!webhookUrl) {
    return false;
  }

  try {
    const res = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        source: "FORME Barbershop Website Chatbot",
        message,
        timestamp: new Date().toISOString(),
      }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

function generateReceptionistReply(rawMessage: string): ChatResponseBody {
  const msg = rawMessage.trim().toLowerCase();

  if (!msg) {
    return {
      reply:
        "Hello! Welcome to FORME Barbershop. How can I help you today? You can ask about our services, prices, hours, or how to request an appointment.",
    };
  }

  // Greeting
  if (/^(hi|hello|hey|good morning|good afternoon|good evening)\b/.test(msg)) {
    return {
      reply:
        "Hello and welcome to FORME Barbershop! I'm your virtual receptionist. I can help you with our haircut and grooming services, pricing, opening hours, or how to request an appointment.",
    };
  }

  // Specific service lookup
  const matchedService = findMatchingService(msg);
  if (matchedService) {
    return {
      reply: `${matchedService.name} is ${matchedService.price} and takes approximately ${matchedService.duration}.\n\n${matchedService.description}\n\nWould you like to request an appointment for this service?`,
      quickActions: [{ label: "Go to Appointment Request", type: "booking" }],
    };
  }

  // Services & prices
  if (
    /\b(service|services|price|prices|pricing|cost|how much|menu|haircut|fade|beard|kids|trim)\b/.test(
      msg
    )
  ) {
    return {
      reply: `Here are our current grooming services at FORME Barbershop:\n\n${formatServicesList()}\n\nLet me know if you'd like details on a specific service or want to request an appointment.`,
      quickActions: [{ label: "Request an Appointment", type: "booking" }],
    };
  }

  // Booking / Appointment assistance
  if (
    /\b(book|booking|appointment|schedule|reserve|slot|available|availability|request)\b/.test(
      msg
    )
  ) {
    return {
      reply:
        "I'd be happy to help you with an appointment request! Please note that all submissions are appointment requests—not automatically confirmed bookings—and require confirmation from our team via WhatsApp.\n\nIn the Appointment Request section below, you can choose your service, preferred barber (Julian Reyes, Devon Brooks, Mateo Silva, or Any Available Barber), preferred date, and time slot (10:00 AM, 11:30 AM, 1:00 PM, 2:30 PM, 4:00 PM, or 5:30 PM), then submit your request directly via WhatsApp.",
      quickActions: [
        { label: "Go to Booking Form", type: "booking" },
        { label: "Message on WhatsApp", type: "whatsapp" },
      ],
    };
  }

  // Barbers
  if (/\b(barber|barbers|stylist|who|julian|devon|mateo)\b/.test(msg)) {
    return {
      reply: `Our barbers at FORME Barbershop are:\n• Julian Reyes\n• Devon Brooks\n• Mateo Silva\n\nYou can also select "Any Available Barber" when submitting your appointment request. Live chair availability is confirmed by our team via WhatsApp.`,
      quickActions: [{ label: "Request an Appointment", type: "booking" }],
    };
  }

  // Hours & Location
  if (
    /\b(hour|hours|open|opening|close|closing|when|location|address|where|los angeles|map|phone|call|contact|walk-in|walk in)\b/.test(
      msg
    )
  ) {
    return {
      reply: `FORME Barbershop is located in ${SHOP_INFO.location}.\n\nOpening Hours:\n${SHOP_INFO.hours}\n\nPhone: ${SHOP_INFO.phone}\n\nWalk-ins are welcome when chairs are open—feel free to message us on WhatsApp for same-day availability.`,
      quickActions: [{ label: "Message on WhatsApp", type: "whatsapp" }],
    };
  }

  // WhatsApp / Human assistance
  if (/\b(whatsapp|human|person|speak|talk|staff|help|support)\b/.test(msg)) {
    return {
      reply:
        "You can reach our team directly on WhatsApp for same-day availability, booking confirmations, or any personal assistance.",
      quickActions: [{ label: "Message on WhatsApp", type: "whatsapp" }],
    };
  }

  // Out-of-scope / Fallback
  return {
    reply:
      "I'm here to help with questions about FORME Barbershop—such as our services, prices, opening hours, location, and appointment requests. For anything else or direct assistance, please reach out to our team on WhatsApp.",
    quickActions: [
      { label: "Message on WhatsApp", type: "whatsapp" },
      { label: "Go to Booking Form", type: "booking" },
    ],
  };
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ChatRequestBody;
    const message = typeof body?.message === "string" ? body.message.trim() : "";

    if (!message) {
      return NextResponse.json(
        { error: "Please enter a message before sending." },
        { status: 400 }
      );
    }

    if (message.length > 1000) {
      return NextResponse.json(
        { error: "Message is too long. Please keep it under 1,000 characters." },
        { status: 400 }
      );
    }

    // Forward enquiry to Zapier if a server-side webhook URL is configured
    if (
      /\b(book|booking|appointment|enquir|contact|callback|call me)\b/i.test(
        message
      )
    ) {
      await forwardLeadToZapier(message);
    }

    const response = generateReceptionistReply(message);
    return NextResponse.json(response);
  } catch {
    return NextResponse.json(
      {
        error:
          "Sorry, I'm having trouble responding right now. Please try again or message us directly on WhatsApp.",
      },
      { status: 500 }
    );
  }
}
