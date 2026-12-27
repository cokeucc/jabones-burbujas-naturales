// src/components/ProductCard.jsx
import { useState } from "react";
import { motion } from "framer-motion";
import { useCart } from "./CartContext";
import ProductModal from "./ProductModal";

export default function ProductCard({ producto }) {
  const { addToCart } = useCart();
  const [showToast, setShowToast] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleAdd = (e) => {
    e.stopPropagation();
    addToCart(producto);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 1800);
  };

  const handleOpenModal = (e) => {
    if (e) e.stopPropagation();
    setIsModalOpen(true);
  };

  return (
    <>
      <motion.article
        className="
          relative bg-white rounded-2xl shadow-lg overflow-hidden
          flex flex-col cursor-pointer
          h-[320px] sm:h-[340px]
        "
        whileHover={{ scale: 1.02 }}
        transition={{ type: "spring", stiffness: 220, damping: 20 }}
        aria-labelledby={`producto-${producto.id}`}
        onClick={() => handleOpenModal(null)}
      >
        {/* ✅ Imagen grande (≈6 cm) */}
        <div className="w-full h-[240px] sm:h-[255px] bg-rose-50 overflow-hidden">
          <img
            src={producto.imagen}
            alt={producto.nombre}
            loading="lazy"
            decoding="async"
            // ✅ OPCIÓN A (recomendada): llena todo y se ven todas iguales (puede recortar un poco)
            className="h-full w-full object-cover object-center transition-transform duration-300 hover:scale-105"

            // ✅ OPCIÓN B: muestra completa (pueden quedar espacios a los lados/arriba según formato)
            // className="h-full w-full object-contain object-center transition-transform duration-300 hover:scale-105"
          />
        </div>

        {/* ✅ Zona blanca compacta (≈2 cm) */}
        <div className="h-[80px] sm:h-[85px] px-3 py-2 flex flex-col justify-between">
          <div className="text-center leading-tight">
            <h3
              id={`producto-${producto.id}`}
              className="text-sm font-medium text-rose-700 truncate"
              title={producto.nombre}
            >
              {producto.nombre}
            </h3>

            <div className="mt-1 flex items-center justify-center gap-3">
              <span className="text-sm text-rose-600 font-semibold">
                ${producto.precio.toLocaleString("es-CL")}
              </span>

              <button
                className="text-xs text-pink-600 hover:underline focus:outline-none focus:ring-2 focus:ring-pink-300 rounded"
                aria-label={`Ver descripción completa de ${producto.nombre}`}
                onClick={handleOpenModal}
                type="button"
              >
                Ver detalles
              </button>
            </div>
          </div>

          {/* ✅ Botón dentro de la zona blanca (no se sale) */}
          <button
            onClick={handleAdd}
            className="w-full bg-pink-600 hover:bg-pink-700 text-white py-1.5 rounded-full shadow-sm transition text-sm leading-none"
            aria-label={`Agregar ${producto.nombre} al carrito`}
            type="button"
          >
            Agregar al carrito
          </button>
        </div>

        {showToast && (
          <div
            className="pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-3 bg-rose-700 text-white px-3 py-1.5 rounded-full text-sm shadow animate-fadeInOut"
            aria-live="polite"
          >
            Añadido ✔
          </div>
        )}
      </motion.article>

      {isModalOpen && (
        <ProductModal
          producto={producto}
          onClose={() => setIsModalOpen(false)}
        />
      )}
    </>
  );
}