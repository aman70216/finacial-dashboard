import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Financial Dashboard",
  description: "Wealth management analytics dashboard"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
