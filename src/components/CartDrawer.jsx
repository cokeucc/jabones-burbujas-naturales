// src/components/CartDrawer.jsx
import { useState } from "react";
import { useCart } from "./CartContext";
import { WHATSAPP_NUMBER } from "../config";

export default function CartDrawer() {
  const {
    cart = [],
    total = 0,
    removeFromCart = () => {},
    clearCart = () => {},
    changeQuantity = () => {},
    isOpen = false,
    setIsOpen = () => {},
  } = useCart() || {};

  const [showConfirm, setShowConfirm] = useState(false);

  if (!isOpen) return null;

  const handleRemove = (id) => {
    if (cart.length === 1) {
      removeFromCart(id);
      setIsOpen(false);
    } else {
      removeFromCart(id);
    }
  };

  const handleConfirmVaciar = () => {
    setShowConfirm(false);
    clearCart();
    setIsOpen(false);
  };

  const handleVaciarClick = () => {
    if (cart.length === 0) return;
    setShowConfirm(true);
  };

  const handleComprar = () => {
    if (cart.length === 0) {
      alert("Tu carrito está vacío 🛒");
      return;
    }

    const lineas = cart.map(
      (p) =>
        `• ${p.nombre} x${p.cantidad} — $${(
          p.precio * p.cantidad
        ).toLocaleString("es-CL")}`
    );

    const mensaje = encodeURIComponent(
      `Hola 👋\nQuiero solicitar estos productos:\n\n${lineas.join(
        "\n"
      )}\n\nTotal: $${total.toLocaleString("es-CL")}\n\nPor favor, indícame cómo proceder con el pago y envío.`
    );

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${mensaje}`;

    window.open(url, "_blank", "noopener,noreferrer");

    setIsOpen(false);
    clearCart();
  };

  return (
    <>
      <div
        className="fixed inset-0 bg-black/40 flex justify-end z-50"
        onClick={() => setIsOpen(false)}
      >
        <div
          className="bg-white w-80 h-full shadow-lg p-4 flex flex-col"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold">Tu carrito</h2>
            <button
              onClick={() => setIsOpen(false)}
              className="text-pink-500 font-bold text-lg"
              aria-label="Cerrar carrito"
            >
              ✖
            </button>
          </div>

          {cart.length === 0 ? (
            <p className="text-gray-500 flex-grow flex items-center justify-center">
              El carrito está vacío
            </p>
          ) : (
            <div className="flex-grow overflow-y-auto space-y-4 pr-2">
              {cart.map((item) => {
                const qty = Number(item.cantidad) || 1;
                const price = Number(item.precio) || 0;

                return (
                  <div key={item.id} className="border-b pb-3">
                    <div className="flex justify-between items-start gap-2">
                      <div className="pr-2 min-w-0">
                        <p className="font-medium text-sm truncate">
                          {item.nombre}
                        </p>
                        <p className="text-gray-500 text-xs mt-1">
                          {qty} × ${price.toLocaleString("es-CL")}
                        </p>
                      </div>

                      <div className="flex flex-col items-end gap-1 shrink-0">
                        <p className="text-sm font-semibold">
                          ${(price * qty).toLocaleString("es-CL")}
                        </p>
                        <button
                          onClick={() => handleRemove(item.id)}
                          className="text-red-500 hover:text-red-700 text-xs"
                          aria-label={`Quitar ${item.nombre}`}
                        >
                          Quitar
                        </button>
                      </div>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => changeQuantity(item.id, -1)}
                          className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 active:bg-gray-300 text-gray-700 font-bold flex items-center justify-center"
                          aria-label={
                            qty <= 1
                              ? `Quitar ${item.nombre}`
                              : `Disminuir cantidad de ${item.nombre}`
                          }
                          title={qty <= 1 ? "Quitar" : "Disminuir"}
                        >
                          –
                        </button>

                        <span
                          className="min-w-[28px] text-center font-semibold"
                          aria-label={`Cantidad: ${qty}`}
                        >
                          {qty}
                        </span>

                        <button
                          type="button"
                          onClick={() => changeQuantity(item.id, +1)}
                          className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 active:bg-gray-300 text-gray-700 font-bold flex items-center justify-center"
                          aria-label={`Aumentar cantidad de ${item.nombre}`}
                          title="Aumentar"
                        >
                          +
                        </button>
                      </div>

                      <span className="text-xs text-gray-500">
                        Subtotal: ${(price * qty).toLocaleString("es-CL")}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {cart.length > 0 && (
            <div className="mt-4 border-t pt-4 space-y-2">
              <div className="flex justify-between font-semibold text-pink-700">
                <span>Total:</span>
                <span>${total.toLocaleString("es-CL")}</span>
              </div>

              <button
                onClick={handleComprar}
                className="w-full bg-green-500 text-white py-2 rounded hover:bg-green-600 transition"
              >
                Enviar solicitud por WhatsApp
              </button>

              <button
                onClick={handleVaciarClick}
                className="w-full bg-pink-500 text-white py-2 rounded hover:bg-pink-600 transition"
              >
                Vaciar carrito
              </button>
            </div>
          )}
        </div>
      </div>

      {showConfirm && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/40 z-[9999]">
          <div className="bg-white p-6 rounded-2xl shadow-xl text-center w-80 mx-4">
            <p className="text-gray-800 text-lg mb-4">
              ¿Seguro que deseas vaciar el carrito?
            </p>
            <div className="flex justify-center gap-3">
              <button
                onClick={() => setShowConfirm(false)}
                className="px-4 py-2 rounded-md bg-gray-300 hover:bg-gray-400"
              >
                Cancelar
              </button>
              <button
                onClick={handleConfirmVaciar}
                className="px-4 py-2 rounded-md bg-pink-600 text-white hover:bg-pink-700"
              >
                Aceptar
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}