import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ChatBot from "@/components/ChatBot";
import CartDrawer from "@/components/CartDrawer";
import CartFloatingButton from "@/components/CartFloatingButton";
import { CartProvider } from "@/context/CartContext";
import { ThemeProvider } from "@/context/ThemeContext";

export const metadata: Metadata = {
  title: "Tortas y Snak's | Andrés Suárez - Distribución Tienda a Tienda",
  description: "Tortas y Snak's fundada por Andrés Suárez. Distribución tienda a tienda desde 2010 de tortas artesanales, ponqués en paquete individual y repostería.",
  keywords: ["Tortas y Snaks", "Andrés Suárez", "distribución tienda a tienda", "tortas", "snaks", "repostería", "Colombia"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="w-full max-w-full overflow-x-hidden">
      <body className="antialiased min-h-screen flex flex-col w-full max-w-full overflow-x-hidden bg-[#fbf5f2] dark:bg-[#0f0305] text-[#1c0608] dark:text-[#fde8e8] transition-colors duration-300">
        <ThemeProvider>
          <CartProvider>
            <Navbar />
            <main className="flex-1 w-full max-w-full">{children}</main>
            <Footer />
            <CartDrawer />
            <CartFloatingButton />
            <ChatBot />
          </CartProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
