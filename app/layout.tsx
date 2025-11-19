import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aveline - Analyste de Cohérence Narrative",
  description: "Architecte littéraire et stratège narrative professionnelle",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className="antialiased bg-gray-50 text-gray-900">
        {children}
      </body>
    </html>
  );
}
