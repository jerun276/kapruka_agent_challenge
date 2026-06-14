import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kapru — Your Gift-Finding Buddy at Kapruka",
  description:
    "Chat with Kapru to discover and buy the perfect gift on Kapruka. Sinhala, English, and Tanglish supported.",
  openGraph: {
    title: "Kapru — AI Shopping Agent",
    description: "Find the perfect gift through conversation.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full">
      <body className="h-full overflow-hidden">{children}</body>
    </html>
  );
}
