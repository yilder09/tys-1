"use client";
import React, { createContext, useContext, useState, useEffect } from "react";
import { Producto } from "@/lib/data";

export interface CartItem {
  producto: Producto;
  cantidad: number;
}

interface CartContextType {
  items: CartItem[];
  addItem: (producto: Producto, cantidad?: number) => void;
  removeItem: (id: string) => void;
  updateCantidad: (id: string, cantidad: number) => void;
  clearCart: () => void;
  totalItems: number;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  // Cargar carrito desde localStorage al montar
  useEffect(() => {
    try {
      localStorage.removeItem("tys_cart");
      const saved = localStorage.getItem("tys_cart_v2");
      if (saved) {
        setItems(JSON.parse(saved));
      }
    } catch {
      // Ignorar errores de parsing
    }
    setIsLoaded(true);
  }, []);

  // Guardar en localStorage al cambiar items
  useEffect(() => {
    if (isLoaded) {
      try {
        localStorage.setItem("tys_cart_v2", JSON.stringify(items));
      } catch {
        // Ignorar errores de storage
      }
    }
  }, [items, isLoaded]);

  const addItem = (producto: Producto, cantidad: number = 1) => {
    setItems((prev) => {
      const existing = prev.find((item) => item.producto.id === producto.id);
      if (existing) {
        return prev.map((item) =>
          item.producto.id === producto.id
            ? { ...item, cantidad: item.cantidad + cantidad }
            : item
        );
      }
      return [...prev, { producto, cantidad }];
    });
    setIsOpen(true); // Abre el carrito automáticamente para confirmar la adición
  };

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((item) => item.producto.id !== id));
  };

  const updateCantidad = (id: string, cantidad: number) => {
    if (cantidad <= 0) {
      removeItem(id);
      return;
    }
    setItems((prev) =>
      prev.map((item) =>
        item.producto.id === id ? { ...item, cantidad } : item
      )
    );
  };

  const clearCart = () => {
    setItems([]);
  };

  const totalItems = items.reduce((sum, item) => sum + item.cantidad, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        updateCantidad,
        clearCart,
        totalItems,
        isOpen,
        setIsOpen,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart debe ser usado dentro de un CartProvider");
  }
  return context;
}
