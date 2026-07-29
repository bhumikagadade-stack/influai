import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Viral Pattern Detector - Influde AI",
  description: "AI-driven 90-day social media performance analysis, outlier removal, K-Means clustering, and actionable growth recommendations.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="bg-[#0B0F19] text-slate-100 antialiased min-h-screen">
        {children}
      </body>
    </html>
  );
}
