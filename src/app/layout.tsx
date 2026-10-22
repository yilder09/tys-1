import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ChatBot from "@/components/ChatBot";

export const metadata: Metadata = {
  title: "Tortas y Snak's | Andrés Suárez - Distribución Tienda a Tienda",
  description: "Tortas y Snak's fundada por Andrés Suárez. Distribución tienda a tienda desde 2010 de tortas artesanales, productos cárnicos y paquetes individuales.",
  keywords: ["Tortas y Snaks", "Andrés Suárez", "distribución tienda a tienda", "productos cárnicos", "tortas", "snaks", "Colombia"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className="antialiased min-h-screen flex flex-col bg-[#faf7f5] text-[#180507]">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <ChatBot />
      </body>
    </html>
  );
}
