// src/components/ProductModal.jsx
import { useEffect, useRef } from 'react'; // ⬅️ IMPORTAR useRef y useEffect
import { X } from 'lucide-react';

export default function ProductModal({ producto, onClose }) {
    // 1. Referencia al contenedor del modal
    const modalRef = useRef(null);

    // Función para cerrar el modal al hacer clic en el fondo
    const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  // Texto de descripción de fallback
  const defaultDescription = "¡Este jabón natural es perfecto para tu piel! Elaborado con aceites botánicos de coco y oliva, contiene extractos puros de rosas y un toque de lavanda. Ideal para pieles sensibles y un baño relajante.";

  // 2. Lógica del Focus Trap (Trampa de Enfoque) y cierre con ESC
  useEffect(() => {
    const handleKeydown = (e) => {
      // Cierre con ESC
      if (e.key === 'Escape') {
        onClose();
      }

      // Focus Trap con Tab
      if (e.key === 'Tab') {
        const focusableElements = modalRef.current.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (e.shiftKey) { // Shift + Tab (navegar hacia atrás)
          if (document.activeElement === firstElement) {
            lastElement.focus();
            e.preventDefault();
          }
        } else { // Solo Tab (navegar hacia adelante)
          if (document.activeElement === lastElement) {
            firstElement.focus();
            e.preventDefault();
          }
        }
      }
    };

    document.addEventListener('keydown', handleKeydown);
    
    // Enfocar el botón de cierre al abrir el modal (UX/A11Y)
    // Usamos setTimeout para asegurar que el DOM esté actualizado
    setTimeout(() => {
      if (modalRef.current) {
        // Enfocamos el primer elemento interactivo, que es el botón de cierre.
        modalRef.current.querySelector('button[aria-label="Cerrar detalles del producto"]')?.focus();
      }
    }, 0);


    // Función de limpieza
    return () => {
      document.removeEventListener('keydown', handleKeydown);
    };
  }, [onClose]); // Dependencia: onClose para que el efecto se actualice si cambia

  return (
    // 3. Se añade role="dialog" y aria-modal="true" para A11Y
    <div 
      className="fixed inset-0 z-50 bg-[rgba(255,246,246,0.9)] flex items-center justify-center p-4 transition-opacity duration-300"
      onClick={handleBackdropClick}
      role="dialog"
      aria-modal="true"
    >
      {/* 4. Se adjunta la referencia del modal aquí */}
      <div ref={modalRef} className="bg-white rounded-xl shadow-2xl max-w-lg w-full relative">
        
        {/* Botón de Cierre (la 'X') */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 p-2 bg-white rounded-full text-gray-700 hover:bg-gray-100 z-10 transition shadow"
          aria-label="Cerrar detalles del producto"
        >
          <X size={24} />
        </button>

        <div className="flex flex-col md:flex-row">
          
          {/* Columna de la Imagen Grande */}
          <div className="w-full md:w-1/2 p-6 bg-rose-50 rounded-t-xl md:rounded-l-xl md:rounded-tr-none flex items-center justify-center">
            <img 
              src={producto.imagen} 
              alt={producto.nombre} 
              className="max-h-80 w-auto object-contain rounded-lg"
            />
          </div>
          
          {/* Columna de la Información */}
          <div className="w-full md:w-1/2 p-6">
            <h2 className="text-2xl font-bold text-pink-700 mb-2">{producto.nombre}</h2>
            
            <p className="text-xl text-pink-600 font-semibold mb-4">${producto.precio.toLocaleString("es-CL")}</p>
            
            <p className="text-gray-600 mb-6 text-sm leading-relaxed">
              {producto.descripcion || defaultDescription}
            </p>
            
            <p className="text-sm text-gray-500 mt-4">
              Para agregar a tu pedido, usa el botón "Agregar al carrito" que está debajo del producto.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}