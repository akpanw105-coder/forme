"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { MessageSquare, X, Send, ArrowUpRight, Calendar } from "lucide-react";
import { siteConfig, isWhatsAppConfigured } from "@/config/site";
import { buildWhatsAppUrl } from "@/lib/booking";

interface QuickAction {
  label: string;
  type: "booking" | "whatsapp";
}

interface ChatMessage {
  id: string;
  role: "assistant" | "user";
  content: string;
  quickActions?: QuickAction[];
}

const WELCOME_MESSAGE: ChatMessage = {
  id: "welcome",
  role: "assistant",
  content:
    "Welcome to FORME Barbershop. I'm your virtual receptionist—ask me about our services, pricing, opening hours, or how to request an appointment.",
};

const SUGGESTED_QUESTIONS = [
  "What services and prices do you offer?",
  "What are your opening hours?",
  "How do I book an appointment?",
  "Which barbers are available?",
];

export function Chatbot() {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MESSAGE]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const nextIdRef = useRef(0);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isLoading, isOpen]);

  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => {
        inputRef.current?.focus();
      }, 150);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  const handleQuickAction = (action: QuickAction) => {
    if (action.type === "booking") {
      const bookingEl = document.getElementById("booking");
      if (bookingEl) {
        bookingEl.scrollIntoView({ behavior: "smooth" });
      } else {
        router.push("/#booking");
      }
      if (window.innerWidth < 640) {
        setIsOpen(false);
      }
      return;
    }

    if (action.type === "whatsapp") {
      if (isWhatsAppConfigured(siteConfig.whatsappNumber)) {
        const url = buildWhatsAppUrl(
          siteConfig.whatsappNumber,
          "Hello FORME Barbershop, I'd like to speak with someone about an appointment."
        );
        window.open(url, "_blank", "noopener,noreferrer");
      } else {
        const contactEl = document.getElementById("contact");
        if (contactEl) {
          contactEl.scrollIntoView({ behavior: "smooth" });
        } else {
          router.push("/#contact");
        }
        if (window.innerWidth < 640) {
          setIsOpen(false);
        }
      }
    }
  };

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isLoading) return;

    setError(null);
    nextIdRef.current += 1;
    const userMsg: ChatMessage = {
      id: `user-${nextIdRef.current}`,
      role: "user",
      content: trimmed,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: trimmed }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(
          data?.error ||
            "Unable to reach our virtual receptionist right now. Please try again."
        );
      }

      nextIdRef.current += 1;
      const assistantMsg: ChatMessage = {
        id: `assistant-${nextIdRef.current}`,
        role: "assistant",
        content: data.reply,
        quickActions: data.quickActions,
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again or contact us on WhatsApp.";
      setError(message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end">
      {/* Chat Window */}
      <div
        role="dialog"
        aria-label="FORME Barbershop Virtual Receptionist"
        aria-hidden={!isOpen}
        className={`mb-3 w-[calc(100vw-2rem)] sm:w-[380px] h-[min(520px,calc(100vh-6rem))] sm:h-[540px] bg-light-surface-container-lowest border border-light-outline-variant rounded shadow-xl flex flex-col overflow-hidden transition-all duration-200 ease-out origin-bottom-right ${
          isOpen
            ? "opacity-100 translate-y-0 scale-100 pointer-events-auto"
            : "opacity-0 translate-y-3 scale-95 pointer-events-none"
        }`}
      >
        {/* Header */}
        <div className="px-4 py-3.5 bg-light-primary text-light-on-primary flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded bg-light-on-primary/10 flex items-center justify-center">
              <MessageSquare className="w-4 h-4" aria-hidden="true" />
            </div>
            <div className="flex flex-col">
              <span className="font-headline text-[15px] leading-[18px] tracking-wide font-bold uppercase">
                FORME Receptionist
              </span>
              <span className="font-label text-[11px] leading-[14px] text-light-on-primary/75">
                Virtual Assistant · Los Angeles
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label="Close chat"
            className="p-1.5 rounded text-light-on-primary/80 hover:text-light-on-primary hover:bg-light-on-primary/10 transition-colors duration-150"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3 bg-light-background">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex flex-col gap-2 ${
                msg.role === "user" ? "items-end" : "items-start"
              }`}
            >
              <div
                className={`max-w-[85%] px-3.5 py-2.5 rounded text-[13.5px] leading-[20px] font-body whitespace-pre-line ${
                  msg.role === "user"
                    ? "bg-light-primary text-light-on-primary"
                    : "bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant"
                }`}
              >
                {msg.content}
              </div>

              {msg.quickActions && msg.quickActions.length > 0 && (
                <div className="flex flex-wrap gap-1.5 max-w-[85%]">
                  {msg.quickActions.map((action) => (
                    <button
                      key={action.label}
                      type="button"
                      onClick={() => handleQuickAction(action)}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-light-surface-container-lowest border border-light-outline-variant rounded font-label text-[12px] leading-[16px] font-semibold text-light-on-surface hover:border-light-primary hover:bg-light-surface-container transition-colors duration-150"
                    >
                      {action.type === "booking" ? (
                        <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        <ArrowUpRight
                          className="w-3.5 h-3.5"
                          aria-hidden="true"
                        />
                      )}
                      <span>{action.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}

          {/* Suggested Questions (shown when only welcome message is present) */}
          {messages.length === 1 && !isLoading && (
            <div className="flex flex-col gap-1.5 pt-1">
              <span className="font-label text-[11px] leading-[14px] tracking-[0.4px] uppercase font-semibold text-light-secondary">
                Suggested Questions
              </span>
              <div className="flex flex-wrap gap-1.5">
                {SUGGESTED_QUESTIONS.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => sendMessage(q)}
                    className="text-left px-2.5 py-1.5 bg-light-surface-container-lowest border border-light-outline-variant rounded font-body text-[12px] leading-[16px] text-light-on-surface hover:border-light-primary hover:bg-light-surface-container transition-colors duration-150"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Typing Indicator */}
          {isLoading && (
            <div className="flex items-start">
              <div
                aria-label="Receptionist is typing"
                className="px-3.5 py-2.5 rounded bg-light-surface-container-lowest border border-light-outline-variant flex items-center gap-1.5"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-light-secondary animate-bounce [animation-delay:-0.3s]" />
                <span className="w-1.5 h-1.5 rounded-full bg-light-secondary animate-bounce [animation-delay:-0.15s]" />
                <span className="w-1.5 h-1.5 rounded-full bg-light-secondary animate-bounce" />
              </div>
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div
              role="alert"
              className="px-3 py-2 rounded bg-light-error-container text-light-on-error-container text-[12.5px] leading-[18px] font-body"
            >
              {error}
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <form
          onSubmit={handleSubmit}
          className="p-3 bg-light-surface-container-lowest border-t border-light-outline-variant flex items-center gap-2 shrink-0"
        >
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about services, hours, or booking..."
            disabled={isLoading}
            maxLength={1000}
            aria-label="Message to FORME Receptionist"
            className="flex-1 min-w-0 px-3 py-2 bg-light-background border border-light-outline-variant rounded text-[13.5px] leading-[20px] font-body text-light-on-surface placeholder:text-light-secondary focus:outline-none focus:border-light-primary disabled:opacity-60"
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            aria-label="Send message"
            className="p-2.5 rounded bg-light-primary text-light-on-primary hover:bg-charcoal transition-colors duration-150 disabled:opacity-40 disabled:cursor-not-allowed shrink-0"
          >
            <Send className="w-4 h-4" aria-hidden="true" />
          </button>
        </form>
      </div>

      {/* Floating Launcher */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? "Close virtual receptionist" : "Open virtual receptionist"}
        aria-expanded={isOpen}
        className="w-13 h-13 rounded-full bg-light-primary text-light-on-primary border border-light-outline-variant shadow-lg flex items-center justify-center hover:bg-charcoal transition-transform duration-150 ease-out active:scale-95"
      >
        {isOpen ? (
          <X className="w-5 h-5" aria-hidden="true" />
        ) : (
          <MessageSquare className="w-5 h-5" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
