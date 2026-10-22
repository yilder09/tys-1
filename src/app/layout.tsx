import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import ChatBot from "@/components/ChatBot";

export const metadata: Metadata = {
  title: "Tortas Y Snak's 🍰 | Catálogo Digital",
  description: "Catálogo digital de Tortas Y Snak's. Distribución tienda a tienda desde 2010. Tortas, cupcakes, snacks y más.",
  keywords: ["tortas", "snaks", "pastelería", "repostería", "distribución", "tienda a tienda"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className="antialiased min-h-screen">
        <Navbar />
        <main>{children}</main>
        <ChatBot />
      </body>
    </html>
  );
}
