// src/components/Footer.jsx
import { Instagram } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="bg-rose-50 py-8 border-t border-rose-100"
      role="contentinfo"
      aria-label="Pie de página del sitio Jabones Burbujas Naturales"
    >
      <div className="max-w-5xl mx-auto px-6 text-center text-rose-600 font-medium">
        <p>
          © {currentYear}{" "}
          <span className="font-semibold">Jabones Burbujas Naturales</span> ·
          Hecho con 💖 y React
        </p>

        <nav className="mt-4 flex justify-center gap-6 text-sm text-rose-500 items-center flex-wrap">
          <a
            href="#productos"
            className="hover:text-pink-600 transition focus:outline-none focus:ring-2 focus:ring-pink-300 rounded"
          >
            Los más vendidos
          </a>

          <a
            href="#categorias"
            className="hover:text-pink-600 transition focus:outline-none focus:ring-2 focus:ring-pink-300 rounded"
          >
            Nuestros Productos
          </a>

          <a
            href="#faq"
            className="hover:text-pink-600 transition focus:outline-none focus:ring-2 focus:ring-pink-300 rounded"
          >
            Preguntas Frecuentes
          </a>

          {/* 🔥 Instagram PRO (icono + deeplink mobile + fallback web) */}
          <a
            href="https://www.instagram.com/jabones_burbujas_naturales/"
            onClick={(e) => {
              const isMobile = /Android|iPhone|iPad|iPod/i.test(
                navigator.userAgent
              );

              if (!isMobile) return;

              e.preventDefault();

              // intento abrir app
              window.location.href =
                "instagram://user?username=jabones_burbujas_naturales";

              // fallback web
              setTimeout(() => {
                window.open(
                  "https://www.instagram.com/jabones_burbujas_naturales/",
                  "_blank",
                  "noopener,noreferrer"
                );
              }, 1200);
            }}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 hover:text-pink-600 transition focus:outline-none focus:ring-2 focus:ring-pink-300 rounded"
            aria-label="Instagram Jabones Burbujas Naturales"
          >
            <Instagram size={18} />
            <span className="hidden sm:inline">Instagram</span>
          </a>
        </nav>
      </div>
    </footer>
  );
}