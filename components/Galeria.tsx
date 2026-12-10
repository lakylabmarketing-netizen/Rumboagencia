'use client';
import { useEffect, useState } from 'react';

export type Foto = { src: string; alt: string; etiqueta: string; video?: string };

/** Carrusel de fotos con miniaturas debajo. Avanza solo cada pocos segundos hasta que el usuario elige una. */
export default function Galeria({ fotos }: { fotos: Foto[] }) {
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (!auto || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => setI((n) => (n + 1) % fotos.length), 4500);
    return () => clearInterval(t);
  }, [auto, fotos.length]);

  const f = fotos[i];
  return (
    <div>
      <div className="relative overflow-hidden rounded-[28px] bg-papel shadow-[0_30px_60px_-30px_rgba(0,0,0,.45)]">
        {f.video ? (
          <video key={f.video} autoPlay muted loop playsInline preload="metadata" poster={f.src} className="aspect-[4/5] w-full object-cover" aria-label={f.alt}>
            <source src={f.video} type="video/mp4" />
          </video>
        ) : <img key={f.src} src={f.src} alt={f.alt} className="aspect-[4/5] w-full object-cover" />}
        <span className="absolute bottom-4 left-4 rounded-full bg-black/60 px-4 py-2 text-[16px] font-semibold text-white backdrop-blur">{f.etiqueta}</span>
      </div>
      <div className="mt-3 grid grid-cols-6 gap-2" role="tablist" aria-label="Fotos">
        {fotos.map((x, n) => (
          <button key={x.src} type="button" role="tab" aria-selected={n === i} aria-label={x.etiqueta}
            onClick={() => { setI(n); setAuto(false); }}
            className={`overflow-hidden rounded-xl border-2 transition-colors ${n === i ? 'border-naranja' : 'border-transparent opacity-70 hover:opacity-100'}`}>
            <img src={x.src} alt="" className="aspect-square w-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}
