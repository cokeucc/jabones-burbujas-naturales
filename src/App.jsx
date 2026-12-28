// src/App.jsx
import { useRef, useState } from "react";
import { Helmet } from "react-helmet-async";
import Navbar from "./components/Navbar";
import ProductCard from "./components/ProductCard";
import WhatsAppButton from "./components/WhatsAppButton";
import { CartProvider } from "./components/CartContext";
import CartDrawer from "./components/CartDrawer";
import Hero from "./components/Hero";
import Footer from "./components/Footer";
import AccordionItem from "./components/AccordionItem";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { productosDestacados, productos } from "./data/products";

function App() {
  const destacadosRef = useRef(null);
  const categoriasRef = useRef(null);
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState("Todos");

  // ✅ Scroll 1 tarjeta por click (card + gap real)
  const getScrollStep = (container) => {
    if (!container) return 0;

    const firstChild = container.firstElementChild;
    if (!firstChild) return 0;

    // gap real del contenedor (gap en flex)
    const styles = window.getComputedStyle(container);
    const gapValue = styles.gap || styles.columnGap || "0px";
    const gap = parseFloat(gapValue) || 0;

    // ancho real del item (incluye min-width)
    const itemWidth = firstChild.getBoundingClientRect().width;

    return itemWidth + gap;
  };

  const scrollByOne = (ref, direction) => {
    const container = ref.current;
    if (!container) return;

    const step = getScrollStep(container);
    if (!step) return;

    container.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  const scrollLeft = (ref) => scrollByOne(ref, -1);
  const scrollRight = (ref) => scrollByOne(ref, 1);

  // 🧼 SEO dinámico por categoría
  const seoData = {
    Todos: {
      title:
        "Jabones Naturales y Recuerdos Personalizados | Jabones Burbujas Naturales",
      description:
        "Descubre recuerdos personalizados para baby shower, matrimonio, bautizo, graduación, cumpleaños y despedida de soltera. Jabones naturales hechos a mano en Chile.",
      keywords:
        "jabones naturales, jabones artesanales, recuerdos para eventos, recuerdos personalizados, regalos naturales, jabones Chile",
    },
    Matrimonio: {
      title:
        "Recuerdos para Matrimonio | Jabones Artesanales Personalizados | Jabones Burbujas Naturales",
      description:
        "Sorprende a tus invitados con recuerdos de matrimonio únicos: jabones artesanales personalizados con fragancias naturales y empaques elegantes.",
      keywords:
        "recuerdos para matrimonio, regalos para matrimonio, jabones personalizados, jabones naturales, recuerdos boda, souvenirs boda",
    },
    "Despedida Soltera": {
      title:
        "Recuerdos para Despedida de Soltera | Jabones Divertidos y Aromáticos | Jabones Burbujas Naturales",
      description:
        "Celebra con estilo tu despedida de soltera con jabones artesanales personalizados y fragancias irresistibles. Recuerdos únicos hechos a mano.",
      keywords:
        "recuerdos despedida de soltera, jabones despedida soltera, regalos fiesta, souvenirs despedida, jabones personalizados",
    },
    "Baby Shower": {
      title:
        "Recuerdos para Baby Shower | Jabones Naturales y Personalizados | Jabones Burbujas Naturales",
      description:
        "Dale ternura a tu baby shower con recuerdos únicos: jabones naturales con aromas suaves, diseños personalizados y presentaciones adorables.",
      keywords:
        "recuerdos baby shower, regalos baby shower, jabones baby shower, jabones personalizados, recuerdos bebé, souvenirs baby shower",
    },
    Religiosos: {
      title:
        "Recuerdos Religiosos | Bautizo, Confirmación y Primera Comunión | Jabones Burbujas Naturales",
      description:
        "Recuerdos delicados y elegantes para celebraciones religiosas: jabones naturales hechos a mano con amor, perfectos para regalar a tus invitados.",
      keywords:
        "recuerdos religiosos, recuerdos bautizo, recuerdos primera comunión, recuerdos confirmación, jabones personalizados, jabones naturales",
    },
    Cumpleaños: {
      title:
        "Recuerdos para Cumpleaños | Jabones Coloridos y Aromáticos | Jabones Burbujas Naturales",
      description:
        "Haz que cada cumpleaños sea especial con recuerdos personalizados: jabones naturales con aromas frutales y colores vibrantes.",
      keywords:
        "recuerdos cumpleaños, jabones cumpleaños, regalos cumpleaños, jabones personalizados, jabones naturales, souvenirs cumpleaños",
    },
    Graduacion: {
      title:
        "Recuerdos para Graduación | Jabones Artesanales Personalizados | Jabones Burbujas Naturales",
      description:
        "Celebra tu logro con recuerdos de graduación elegantes y naturales. Jabones hechos a mano para compartir con familia y amigos.",
      keywords:
        "recuerdos graduación, jabones graduación, regalos graduación, jabones personalizados, recuerdos evento, jabones Chile",
    },
    "15 Anos": {
      title:
        "Recuerdos para 15 Años | Jabones Artesanales Personalizados | Jabones Burbujas Naturales",
      description:
        "Recuerdos únicos para quinceañeras: jabones artesanales personalizados con fragancias naturales y diseños elegantes para tus invitados.",
      keywords:
        "recuerdos 15 años, recuerdos quinceañera, jabones 15 años, souvenirs quince años, jabones personalizados, jabones naturales",
    },
    "Cristales Aromaticos": {
      title:
        "Cristales Aromáticos | Aromas Naturales para tu Hogar | Jabones Burbujas Naturales",
      description:
        "Cristales aromáticos hechos a mano para perfumar tus espacios y regalar. Fragancias naturales y presentaciones delicadas.",
      keywords:
        "cristales aromaticos, aromatizante hogar, cristales perfumados, regalos aromaticos, aromas naturales",
    },
  };

  const currentSEO = seoData[categoriaSeleccionada] || seoData.Todos;

  const categorias = [
    "Todos",
    "Matrimonio",
    "Despedida Soltera",
    "Baby Shower",
    "Religiosos",
    "Cumpleaños",
    "Graduacion",
    "15 Anos",
    "Cristales Aromaticos",
  ];

  const productosFiltrados =
    categoriaSeleccionada === "Todos"
      ? productos
      : productos.filter((p) => p.categoria === categoriaSeleccionada);

  // ❓ Preguntas Frecuentes
  const faqData = [
    {
      pregunta: "¿Cómo hago mi pedido y cuál es el proceso de pago?",
      respuesta:
        "El proceso es simple: elige tus productos y añádelos al carrito. Al finalizar, la solicitud nos llega directamente por WhatsApp. En ese momento, coordinaremos contigo los detalles del pedido y la fecha de envío, te enviaremos los datos para la transferencia electrónica para concretar la venta. La elaboración de tu pedido inicia una vez confirmado el pago (total o abono del 50%).",
    },
    {
      pregunta:
        "¿Con cuánto tiempo de anticipación debo encargar recuerdos personalizados?",
      respuesta:
        "Para garantizar la calidad y el diseño, recomendamos contactar con un mínimo de 2 a 4 semanas de anticipación antes de la fecha de tu evento. La fabricación comienza una vez confirmado el depósito.",
    },
    {
      pregunta: "¿Qué medios de pago tienen disponibles?",
      respuesta: "Nuestro único medio de pago es la transferencia electrónica.",
    },
    {
      pregunta: "¿Tienen tienda física y entregan de forma presencial?",
      respuesta:
        "No, somos una tienda 100% online de la Region Metropolitana, no contamos con punto de venta ni realizamos entregas presenciales.",
    },
    {
      pregunta: "¿Realizan envíos a todo Chile?",
      respuesta:
        "Sí, ¡enviamos a todo Chile! Utilizamos Starken y Blue Express como nuestros principales socios logísticos. El costo del envío no está incluido en el valor de tu pedido. Una vez que tu pedido ha sido fabricado y entregado en la sucursal de Starken o Blue Express, ellos determinan el costo y los plazos de entrega, según tu dirección.",
    },
    {
      pregunta: "¿Dónde puedo ver referencias de sus trabajos y entregas?",
      respuesta:
        "Puedes revisar referencias reales en nuestro Instagram, específicamente en las historias destacadas y en Facebook en el icono opiniones, donde verás los comentarios de quienes ya han confiado en nosotros para sus eventos especiales.",
    },
  ];

  // 🧼 Carrusel
  const Carrusel = ({ titulo, data, referencia }) => (
    <section className="relative pb-6 bg-rose-50">
      <h2
        className={`text-center mb-8 tracking-tighter ${
          titulo.includes("🧼")
            ? "text-2xl font-semibold text-pink-700"
            : "text-3xl font-extrabold text-pink-700"
        }`}
      >
        {titulo}
      </h2>

      <div className="relative">
        <button
          onClick={() => scrollLeft(referencia)}
          className="absolute left-2 sm:-left-4 top-1/2 -translate-y-1/2 bg-rose-100 text-rose-600 p-3 rounded-full shadow-sm z-20 hover:bg-rose-200 transition"
          aria-label="Anterior"
          type="button"
        >
          <ArrowLeft size={20} />
        </button>

        <div
          ref={referencia}
          className="flex overflow-x-auto gap-6 scroll-smooth no-scrollbar snap-x snap-mandatory pb-4 px-[calc((100%-280px)/2)] sm:px-0"
        >
          {data.map((p) => (
            <div
              key={p.id}
              className="flex-shrink-0 w-[32%] min-w-[280px] snap-center"
            >
              <ProductCard producto={p} />
            </div>
          ))}
        </div>

        <button
          onClick={() => scrollRight(referencia)}
          className="absolute right-2 sm:-right-4 top-1/2 -translate-y-1/2 bg-rose-100 text-rose-600 p-3 rounded-full shadow-sm z-20 hover:bg-rose-200 transition"
          aria-label="Siguiente"
          type="button"
        >
          <ArrowRight size={20} />
        </button>
      </div>
    </section>
  );

  // 🔍 Datos estructurados JSON-LD
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Store",
    name: "Jabones Burbujas Naturales",
    description:
      "Jabones artesanales y recuerdos personalizados para matrimonio, baby shower, bautizo, graduación y más.",
    url: "https://www.jabonesburbujasnaturales.cl",
    logo: "https://www.jabonesburbujasnaturales.cl/logo.png",
    makesOffer: productos.map((p) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Product",
        name: p.nombre,
        image: `https://www.jabonesburbujasnaturales.cl${p.imagen}`,
        url: `https://www.jabonesburbujasnaturales.cl#product-${p.id}`,
        category: p.categoria,
        price: p.precio.toString(),
        priceCurrency: "CLP",
        availability: "https://schema.org/InStock",
      },
    })),
  };

  return (
    <CartProvider>
      <Helmet>
        <title>{currentSEO.title}</title>
        <meta name="description" content={currentSEO.description} />
        <meta name="keywords" content={currentSEO.keywords} />
        <meta name="author" content="Jabones Burbujas Naturales" />
        <meta name="robots" content="index, follow" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={currentSEO.title} />
        <meta property="og:description" content={currentSEO.description} />
        <meta property="og:image" content="/logo.png" />
        <meta
          property="og:url"
          content="https://www.jabonesburbujasnaturales.cl"
        />
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      </Helmet>

      <Navbar />
      <Hero />

      {/* Productos Destacados */}
      <section id="productos" className="scroll-mt-28">
        <div className="max-w-7xl mx-auto px-3 sm:px-6">
          <Carrusel
            titulo="🌿 Los más vendidos 🌿"
            data={productosDestacados}
            referencia={destacadosRef}
          />
        </div>
      </section>

      {/* Categorías */}
      <section id="categorias" className="bg-rose-50 scroll-mt-28">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 text-center pt-6 pb-6">
          <h2 className="text-3xl font-extrabold text-pink-700 mb-6 tracking-tighter">
            🌿 Nuestros Productos 🌿
          </h2>

          {/* ✅ Mobile: grid 2 columnas / ✅ Desktop: pills wrap centradas */}
          <div
            className="
              grid grid-cols-2 gap-3
              md:flex md:flex-wrap md:justify-center md:gap-6
              mb-8
            "
          >
            {categorias.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategoriaSeleccionada(cat)}
                className={`w-full md:w-auto px-5 py-2 rounded-full font-medium shadow-md transition hover:scale-105 ${
                  categoriaSeleccionada === cat
                    ? "bg-pink-700 text-white"
                    : "bg-white text-rose-500 border border-rose-100 hover:bg-rose-50"
                }`}
                type="button"
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="px-0 sm:px-0">
            <Carrusel
              titulo={
                categoriaSeleccionada === "Todos"
                  ? "🧼 Todos los productos"
                  : `🧼 ${categoriaSeleccionada}`
              }
              data={productosFiltrados}
              referencia={categoriasRef}
            />
          </div>
        </div>
      </section>

      {/* Preguntas Frecuentes */}
      <section id="faq" className="py-8 bg-white scroll-mt-28">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-2xl font-extrabold text-pink-700 mb-2 tracking-tighter">
            ❓ Preguntas Frecuentes
          </h2>
          <p className="text-gray-600 mb-8">
            Encuentra respuestas a tus dudas más comunes antes de comprar.
          </p>
          <div className="text-left">
            {faqData.map((item, index) => (
              <AccordionItem
                key={index}
                pregunta={item.pregunta}
                respuesta={item.respuesta}
              />
            ))}
          </div>
        </div>
      </section>

      <Footer />
      <CartDrawer />
      <WhatsAppButton />
    </CartProvider>
  );
}

export default App;