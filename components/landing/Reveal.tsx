"use client";

import { ReactNode, useEffect, useRef } from "react";

// Aparece suavemente al entrar en pantalla (sin animación si el usuario la tiene desactivada). Empieza un
// poco antes de asomar y dura medio segundo (bloque M8 del 30/11): al bajar deprisa o saltar a una sección
// el contenido ya está. Sin JavaScript se ve todo desde el principio (app/layout.tsx, <noscript>).
export default function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      el.classList.add("is-visible");
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("is-visible");
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px 10% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`reveal ${className}`} style={delay ? { transitionDelay: `${delay}ms` } : undefined}>
      {children}
    </div>
  );
}
