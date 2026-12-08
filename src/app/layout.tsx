import type { Metadata } from "next";
import {
  Plus_Jakarta_Sans,
  Reddit_Sans_Condensed,
  Source_Code_Pro,
} from "next/font/google";
import { siteConfig } from "@/config/site";
import { Chatbot } from "@/components/Chatbot";
import "./globals.css";

const redditSansCondensed = Reddit_Sans_Condensed({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["600", "700"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const sourceCodePro = Source_Code_Pro({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: siteConfig.name,
  description: siteConfig.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${redditSansCondensed.variable} ${plusJakartaSans.variable} ${sourceCodePro.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col bg-light-background text-light-on-background font-body">
        {children}
        <Chatbot />
      </body>
    </html>
  );
}
