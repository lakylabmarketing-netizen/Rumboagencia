'use client';
import { useRef, useState } from 'react';
import { CONTACT_EMAIL, FACTURACION_RANGOS, GUIA, RANGOS_CUALIFICADOS, WA_HOLA } from '@/lib/content';

// Formulario de captación en pasos: una pregunta por pantalla. Lo procesa Netlify Forms (form «plan»).
// Cada respuesta suma puntos (pts). La suma (0–100) y el tipo de cliente (A, B o C) se envían en campos
// ocultos para poder ordenar los contactos en el Excel que se descarga de Netlify.
type Pregunta = { name: string; q: string; ops: [string, number][] };
const PREGUNTAS: Pregunta[] = [
  { name: 'sector', q: '¿Qué tipo de negocio tienes?', ops: [['Restaurante o bar', 0], ['Cafetería u ocio', 0], ['Estética o clínica', 0], ['Gimnasio o deporte', 0], ['Tienda o comercio', 0], ['Inmobiliaria', 0], ['Taller o concesionario', 0], ['Otro', 0]] },
  { name: 'facturacion', q: '¿Cuánto factura tu negocio al año?', ops: FACTURACION_RANGOS.map((r, i) => [r, [0, 10, 25, 30, 30][i]] as [string, number]) },
  { name: 'decide', q: '¿Quién decide en el negocio?', ops: [['Yo, soy el dueño', 15], ['Soy socio y lo decido con otros', 10], ['Trabajo allí, decide otra persona', 0]] },
  { name: 'equipo', q: '¿Cuántas personas trabajan en tu negocio?', ops: [['Solo yo o 2 personas', 0], ['De 3 a 5', 0], ['De 6 a 15', 0], ['Más de 15', 0]] },
  { name: 'resenas', q: '¿Cuántas reseñas tienes en Google?', ops: [['Menos de 50', 5], ['De 50 a 200', 5], ['De 200 a 500', 3], ['Más de 500', 0], ['No lo sé', 3]] },
  { name: 'inversion', q: '¿Cuánto inviertes ahora en marketing al mes?', ops: [['Nada', 0], ['Menos de 300 €', 3], ['De 300 a 1.000 €', 5], ['Más de 1.000 €', 5]] },
  { name: 'presupuesto', q: 'Si te trajéramos más clientes, ¿cuánto invertirías al mes?', ops: [['Menos de 300 €', 0], ['De 300 a 600 €', 10], ['De 600 a 1.200 €', 20], ['Más de 1.200 €', 25]] },
  { name: 'agencia', q: '¿Has trabajado antes con una agencia de marketing?', ops: [['No, nunca', 0], ['Sí, y fue bien', 0], ['Sí, y fue mal', 0]] },
  { name: 'objetivo', q: '¿Qué es lo que más quieres conseguir?', ops: [['Más clientes entre semana', 0], ['Llenar la temporada baja', 0], ['Más reseñas en Google', 0], ['Que me conozcan en redes', 0], ['Otro', 0]] },
  { name: 'cuando', q: '¿Cuándo te gustaría empezar?', ops: [['Este mes', 20], ['En 1 a 3 meses', 10], ['Solo estoy mirando', 0]] },
];

// Puntos de una respuesta y tipo de cliente según el total.
const puntosDe = (resp: Record<string, string>) =>
  PREGUNTAS.reduce((t, p) => t + (p.ops.find(([o]) => o === resp[p.name])?.[1] ?? 0), 0);
const tipoDe = (puntos: number, cualificado: boolean) =>
  cualificado && puntos >= 70 ? 'A · Llamar hoy' : cualificado && puntos >= 45 ? 'B · Llamar esta semana' : 'C · Solo el kit';

const campo = 'w-full rounded-2xl border-2 border-line bg-black/5 px-4 py-3.5 text-[18px] text-current placeholder:text-muted focus:border-naranja focus:outline-none';
const etiqueta = 'mb-2 block text-[16px] font-semibold';

export default function FormPlan() {
  const form = useRef<HTMLFormElement>(null);
  const [paso, setPaso] = useState(0);
  const [resp, setResp] = useState<Record<string, string>>({});
  const [estado, setEstado] = useState<'rellenando' | 'enviando' | 'hecho' | 'error'>('rellenando');
  const [aviso, setAviso] = useState('');
  const total = PREGUNTAS.length + 1;
  const cualificado = RANGOS_CUALIFICADOS.includes(resp.facturacion || '');
  const puntos = puntosDe(resp);

  const elegir = (name: string, v: string) => {
    setResp((r) => ({ ...r, [name]: v }));
    setTimeout(() => setPaso((p) => Math.min(p + 1, PREGUNTAS.length)), 180);
  };

  const enviar = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const v = (k: string) => String(fd.get(k) || '').trim();
    const falta: string[] = [];
    if (v('nombre').length < 2) falta.push('tu nombre');
    if (v('negocio').length < 2) falta.push('el nombre del negocio');
    if (v('telefono').replace(/\D/g, '').length < 9) falta.push('un teléfono de 9 dígitos');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v('email'))) falta.push('un correo válido');
    if (!fd.get('rgpd')) falta.push('aceptar la política de privacidad');
    if (falta.length) { setAviso(`Falta ${falta.join(', ')}.`); return; }
    if (v('_honey')) return;
    setAviso(''); setEstado('enviando');
    try {
      const res = await fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(fd as unknown as Record<string, string>).toString() });
      if (!res.ok) throw new Error(String(res.status));
      setEstado('hecho');
    } catch {
      setEstado('error');
    }
  };

  if (estado === 'hecho') {
    return (
      <div className="text-center">
        <p className="etiqueta">¡Recibido!</p>
        <h3 className="mt-5 text-[clamp(1.6rem,3vw,2.2rem)]">{cualificado ? 'Tu revisión frente a tu competencia ya está en marcha' : 'Aquí tienes tu kit'}</h3>
        <p className="mx-auto mt-4 max-w-[40ch] text-[18px] text-gris">
          {cualificado
            ? 'Te escribimos por WhatsApp en menos de 48 horas para enseñarte tu revisión y tu plan de 90 días. Mientras, descárgate el kit.'
            : 'Descárgala ahora. Si en algún momento quieres que lo hagamos por ti, escríbenos por WhatsApp.'}
        </p>
        <a href={GUIA.src} download className="btn btn-whatsapp mt-7">Descargar el kit (PDF)</a>
      </div>
    );
  }

  return (
    <form ref={form} name="plan" method="POST" data-netlify="true" netlify-honeypot="_honey" onSubmit={enviar} noValidate>
      <input type="hidden" name="form-name" value="plan" />
      <input type="hidden" name="cualificado" value={cualificado ? 'Sí (factura más de 200.000 €)' : 'No'} />
      <input type="hidden" name="puntos" value={puntos} />
      <input type="hidden" name="tipo" value={tipoDe(puntos, cualificado)} />
      <p className="hidden" aria-hidden><label>No rellenar <input name="_honey" tabIndex={-1} autoComplete="off" /></label></p>

      {/* Progreso */}
      <div className="mb-6 flex items-center gap-3">
        <div className="h-2 flex-1 overflow-hidden rounded-full bg-black/10">
          <div className="h-full rounded-full bg-naranja transition-[width] duration-300" style={{ width: `${((paso + 1) / total) * 100}%` }} />
        </div>
        <span className="text-[15px] font-semibold text-gris">Paso {paso + 1} de {total}</span>
      </div>

      {PREGUNTAS.map((p, i) => (
        <fieldset key={p.name} hidden={paso !== i} className="m-0 border-0 p-0">
          <legend className="text-[clamp(1.4rem,2.6vw,1.8rem)] font-semibold leading-tight">{p.q}</legend>
          <div className="mt-5 grid gap-2 sm:grid-cols-2">
            {p.ops.map(([o]) => (
              <label key={o} className={`flex min-h-[60px] cursor-pointer items-center gap-3 rounded-2xl border-2 px-4 text-[17px] font-semibold transition-colors ${resp[p.name] === o ? 'border-naranja bg-naranja/10' : 'border-line hover:border-naranja/60'}`}>
                <input type="radio" name={p.name} value={o} checked={resp[p.name] === o} onChange={() => elegir(p.name, o)} className="h-5 w-5 accent-[#F04E17]" />
                {o}
              </label>
            ))}
          </div>
          {i > 0 && <button type="button" onClick={() => setPaso(i - 1)} className="mt-5 text-[16px] font-semibold text-gris underline underline-offset-4">← Atrás</button>}
        </fieldset>
      ))}

      {/* Último paso: datos de contacto */}
      <fieldset hidden={paso !== PREGUNTAS.length} className="m-0 border-0 p-0">
        <legend className="text-[clamp(1.4rem,2.6vw,1.8rem)] font-semibold leading-tight">¿A quién le enviamos el regalo?</legend>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div><label htmlFor="p-nombre" className={etiqueta}>Tu nombre *</label><input id="p-nombre" name="nombre" autoComplete="name" placeholder="Nombre y apellidos" className={campo} /></div>
          <div><label htmlFor="p-negocio" className={etiqueta}>Nombre del negocio *</label><input id="p-negocio" name="negocio" autoComplete="organization" placeholder="Tu negocio" className={campo} /></div>
          <div><label htmlFor="p-tel" className={etiqueta}>WhatsApp o teléfono *</label><input id="p-tel" name="telefono" type="tel" autoComplete="tel" placeholder="600 00 00 00" className={campo} /></div>
          <div><label htmlFor="p-email" className={etiqueta}>Correo electrónico *</label><input id="p-email" name="email" type="email" autoComplete="email" placeholder="tucorreo@ejemplo.com" className={campo} /></div>
          <div><label htmlFor="p-pob" className={etiqueta}>Población</label><input id="p-pob" name="poblacion" autoComplete="address-level2" placeholder="Almería, Roquetas, El Ejido…" className={campo} /></div>
          <div><label htmlFor="p-ig" className={etiqueta}>Instagram del negocio</label><input id="p-ig" name="instagram" placeholder="@tunegocio" className={campo} /></div>
        </div>
        <div className="mt-5 flex items-start gap-3">
          <input id="p-rgpd" name="rgpd" type="checkbox" value="acepta" className="mt-1 h-5 w-5 accent-[#F04E17]" />
          <label htmlFor="p-rgpd" className="text-[15px] text-gris">He leído y acepto la <a href="/legal/#privacidad" className="underline underline-offset-4">política de privacidad</a> y que Rumbo use estos datos para enviarme el regalo y contactarme.</label>
        </div>
        {aviso && <p role="alert" className="mt-4 rounded-xl border-2 border-red-600 bg-red-50 p-3 text-[16px] text-red-800">{aviso}</p>}
        {estado === 'error' && (
          <p role="alert" className="mt-4 rounded-xl border-2 border-red-600 bg-red-50 p-3 text-[16px] text-red-800">
            No se ha podido enviar. Escríbenos por <a href={WA_HOLA} className="underline">WhatsApp</a> o a <a href={`mailto:${CONTACT_EMAIL}`} className="underline">{CONTACT_EMAIL}</a> y te lo mandamos.
          </p>
        )}
        <button type="submit" disabled={estado === 'enviando'} className="btn btn-naranja mt-6 w-full !pr-6 text-[1.15rem] disabled:opacity-60">
          {estado === 'enviando' ? 'Enviando…' : 'Quiero mi regalo'}
        </button>
        <button type="button" onClick={() => setPaso(PREGUNTAS.length - 1)} className="mt-4 text-[16px] font-semibold text-gris underline underline-offset-4">← Atrás</button>
      </fieldset>
    </form>
  );
}
