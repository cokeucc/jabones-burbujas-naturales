import { WHATSAPP_NUMBER } from "../config";
import { useCart } from "./CartContext";

export default function WhatsAppButton() {
  const { isOpen } = useCart();

  // ✅ si el drawer está abierto, ocultar el botón flotante
  if (isOpen) return null;

  // ✅ mensaje predefinido para el botón flotante
  const mensaje = encodeURIComponent(
    "Hola 👋 te saluda el equipo de Jabones Burbujas Naturales, ¿en qué podemos ayudarte?"
  );

  return (
    <a
      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${mensaje}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed z-50 right-4 bottom-20 sm:bottom-10 bg-green-500 rounded-full shadow-lg hover:scale-110 transition-transform"
      style={{
        width: "48px",
        height: "48px",
      }}
      aria-label="Abrir WhatsApp"
    >
      <img
        src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg"
        alt="WhatsApp"
        className="w-full h-full p-1.5"
      />
    </a>
  );
}