import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Svarify - AI Recensionssvarare",
  description: "Svara på alla kundrecensioner på 30 sekunder istället för 30 minuter. AI-genererade svar på svenska.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="sv">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
