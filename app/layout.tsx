import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Summit Comfort HVAC · AI Support Demo",
  description: "AI support chatbot demo: answers FAQs, checks service area, captures leads.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
