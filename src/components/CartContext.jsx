import { createContext, useContext, useEffect, useMemo, useState } from "react";

const CartContext = createContext(null);

const STORAGE_KEY = "cart_v1";

function safeParseCart(raw) {
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((p) => p && p.id != null)
      .map((p) => ({
        ...p,
        precio: Number(p.precio) || 0,
        cantidad: Number(p.cantidad) || 1,
      }));
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    if (typeof window === "undefined") return [];
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? safeParseCart(raw) : [];
  });

  const [isOpen, setIsOpen] = useState(false);

  // Persistencia
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch (err) {
      console.error("No se pudo guardar el carrito en localStorage:", err);
    }
  }, [cart]);

  const addToCart = (producto) => {
    setCart((prev) => {
      const existing = prev.find((p) => p.id === producto.id);
      if (existing) {
        return prev.map((p) =>
          p.id === producto.id
            ? { ...p, cantidad: (Number(p.cantidad) || 1) + 1 }
            : p
        );
      }
      return [
        ...prev,
        {
          ...producto,
          precio: Number(producto.precio) || 0,
          cantidad: 1,
        },
      ];
    });
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((p) => p.id !== id));
  };

  const clearCart = () => setCart([]);

  // Cambiar cantidad (+1 / -1). Si queda <= 0, elimina el item.
  const changeQuantity = (id, delta) => {
    setCart((prev) =>
      prev
        .map((p) => {
          if (p.id !== id) return p;
          const nextQty = (Number(p.cantidad) || 1) + delta;
          return { ...p, cantidad: nextQty };
        })
        .filter((p) => (Number(p.cantidad) || 0) > 0)
    );
  };

  // ✅ Total robusto
  const total = useMemo(
    () =>
      cart.reduce(
        (acc, p) => acc + (Number(p.precio) || 0) * (Number(p.cantidad) || 1),
        0
      ),
    [cart]
  );

  // ✅ Total de unidades (para el badge del Navbar)
  const totalItems = useMemo(
    () => cart.reduce((acc, p) => acc + (Number(p.cantidad) || 1), 0),
    [cart]
  );

  return (
    <CartContext.Provider
      value={{
        cart,
        total,
        totalItems, // ✅ nuevo
        addToCart,
        removeFromCart,
        clearCart,
        changeQuantity,
        isOpen,
        setIsOpen,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
