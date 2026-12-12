'use client';
import { useEffect, useRef } from 'react';

// Vídeo en bucle de la portada. Solo se descarga en pantallas grandes (en móvil queda la foto fija).
export default function VideoPortada({ src, poster, alt }: { src: string; poster: string; alt: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v || !window.matchMedia('(min-width: 1024px)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    v.src = src;
    v.play().catch(() => {});
  }, [src]);
  return <video ref={ref} muted loop playsInline preload="none" poster={poster} aria-label={alt} className="h-full w-full object-cover" />;
}
