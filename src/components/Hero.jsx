import { motion } from "framer-motion";
import { useEffect, useRef } from "react";

export default function Hero() {
  const scrollRef = useRef(null);
  const pausedRef = useRef(false);

  useEffect(() => {
    const scroll = scrollRef.current;
    let animationFrame;
    let x = 0;

    const animate = () => {
      if (!scroll) return;
      if (!pausedRef.current) {
        x -= 0.25;
        if (Math.abs(x) >= scroll.scrollWidth / 2) x = 0;
        scroll.style.transform = `translateX(${x}px)`;
      }
      animationFrame = requestAnimationFrame(animate);
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, []);

  const images = ["/1.jpg", "/12.webp", "/6.jpg", "/14.webp", "/9.webp"];

  return (
    <section
      className="relative bg-gradient-to-r from-pink-100 to-pink-50 pt-8 pb-12 md:pt-12 md:pb-20 text-center font-sans overflow-hidden"
      aria-label="Hero - Jabones Burbujas Naturales"
    >
      <motion.h1
        className="font-brand text-4xl md:text-6xl text-pink-600 mb-2 md:mb-4 flex flex-col items-center justify-center gap-0 md:flex-row md:gap-3 leading-none"
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <span>Recuerdos para toda ocasión</span>
        <img
          src="/logo.png"
          alt="Logo Jabones Burbujas Naturales"
          className="h-16 md:h-24 w-auto object-contain bg-transparent select-none mt-0"
          draggable="false"
        />
      </motion.h1>

      <motion.p
        className="text-pink-600 text-sm md:text-lg mb-6 md:mb-10 max-w-2xl mx-auto font-medium"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        El detalle perfecto para celebrar tus fechas más importantes.
      </motion.p>

      <div
        className="relative overflow-hidden w-[calc(100%-2rem)] md:w-[calc(100%-3rem)] mx-auto h-[12rem] md:h-[18rem] rounded-2xl"
        onMouseEnter={() => (pausedRef.current = true)}
        onMouseLeave={() => (pausedRef.current = false)}
        onTouchStart={() => (pausedRef.current = true)}
        onTouchEnd={() => (pausedRef.current = false)}
      >
        <div
          ref={scrollRef}
          className="flex gap-4 h-full will-change-transform transition-transform duration-300 items-center"
          style={{ transform: "translateX(0px)" }}
          aria-hidden="true"
        >
          {[...images, ...images].map((src, i) => (
            <img
              key={i}
              src={src}
              alt="Jabón artesanal"
              loading="lazy"
              decoding="async"
              className="w-[16rem] md:w-[20rem] h-[12rem] md:h-[18rem] object-cover rounded-xl shadow-sm flex-shrink-0"
              draggable="false"
            />
          ))}
        </div>

        <div className="pointer-events-none absolute left-0 top-0 h-full w-12 bg-gradient-to-r from-pink-50 to-transparent" />
        <div className="pointer-events-none absolute right-0 top-0 h-full w-12 bg-gradient-to-l from-pink-50 to-transparent" />
      </div>
    </section>
  );
}