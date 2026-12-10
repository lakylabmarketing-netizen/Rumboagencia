import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import Icon, { WhatsIcon } from '@/components/Icon';
import Reveal from '@/components/Reveal';
import CountUp from '@/components/CountUp';
import Galeria, { type Foto } from '@/components/Galeria';
import FormPlan from '@/components/FormPlan';
import { WA_HOLA, plans, servicePages, testimonials, wa } from '@/lib/content';

// Página de venta: arriba (antes de hacer scroll) todo lo necesario para decidir; debajo, pruebas y explicación.

const FOTOS: Foto[] = [
  { src: '/img/grabando-poster.jpg', video: '/video/grabando-loop.mp4', alt: 'Grabando un vídeo en la terraza de A Lo Cubano', etiqueta: 'Grabamos en tu local' },
  { src: '/img/escena-plato.webp', alt: 'Plato de carne de A Lo Cubano', etiqueta: 'Tus platos' },
  { src: '/img/escena-vino.webp', alt: 'Vino y mesa puesta en A Lo Cubano', etiqueta: 'Tu carta' },
  { src: '/img/escena-terraza.webp', alt: 'Terraza decorada para un cumpleaños', etiqueta: 'Tus eventos' },
  { src: '/img/escena-mesas.webp', alt: 'Mesas preparadas en la terraza', etiqueta: 'Tu local' },
  { src: '/img/escena-sala.webp', alt: 'La sala de A Lo Cubano con el equipo', etiqueta: 'Tu equipo' },
];

const BENEFICIOS = [
  ['Más gente te encuentra en Google', 'A Lo Cubano: más de 18.000 personas vieron su ficha en tres meses.'],
  ['Reseñas de 5 estrellas que convencen', 'De 12 a más de 150 reseñas, todas de cinco estrellas.'],
  ['Vídeos que ve la gente de tu zona', 'Más de 430.000 visualizaciones en TikTok, empezando sin cuenta.'],
  ['Tú no haces nada', 'Vamos a tu local, grabamos, editamos y publicamos nosotros.'],
];

const DUDAS_ARRIBA = [
  ['¿Tengo que salir yo en los vídeos?', 'No. Se puede grabar todo centrado en tu local, tus platos y tu espacio. Lo decides antes de grabar.'],
  ['Nunca he grabado un vídeo. ¿Es un problema?', 'No. Nosotros llevamos el guion y la cámara, y te decimos qué hacer en cada toma.'],
  ['¿Hay permanencia?', 'Campaña es una campaña única. Presencia y Marca son paquetes de tres meses.'],
];

const DUDAS_ABAJO = [
  ['¿Cuánto cuesta?', 'Depende del paquete que elijas. Escríbenos por WhatsApp y te pasamos el precio sin compromiso.'],
  ['¿Cuándo voy a notar algo?', 'El primer mes se nota en la presencia: publicas de forma constante. El movimiento de clientes suele llegar entre el segundo y el tercer mes.'],
  ['¿Qué tipo de negocios lleváis?', 'Restauración y ocio: restaurantes, bares, cafeterías y locales de ocio de Almería.'],
];

const PASOS = [
  ['Llamada', 'Te llamamos, conocemos tu local y te decimos qué haríamos para llenarlo en invierno.'],
  ['Plan y guiones', 'Calendario del mes y un guion para cada vídeo, pensado para la gente de tu zona.'],
  ['Grabamos en tu local', 'Vamos en el momento más tranquilo del día. Tú no tienes que preparar nada.'],
  ['Publicamos y medimos', 'Editamos, publicamos en tus redes y en Google, y cada mes te contamos qué ha funcionado.'],
];

const PARA_TI = [
  'Tienes un restaurante, bar, cafetería o local de ocio en Almería.',
  'En temporada baja las cajas bajan y entre semana entra poca gente.',
  'Sabes que tienes que estar en redes y en Google, pero no tienes tiempo.',
  'Quieres que la gente de tu zona te elija a ti.',
];

// Comparativa: hacerlo tú, una agencia cualquiera y Rumbo
const COMPARA: [string, boolean, boolean, boolean][] = [
  ['Vienen a grabar a tu local', false, false, true],
  ['Centrados en restauración y ocio', false, false, true],
  ['Redes y Google con reseñas a la vez', false, true, true],
  ['Tú no tienes que hacer nada', false, true, true],
  ['Cada mes te cuentan qué ha funcionado', false, true, true],
];

// Lo que pasó con A Lo Cubano, en orden
const CAMINO = [
  ['Julio 2026', 'Empezamos', '12 reseñas en Google y sin cuenta de TikTok. Primera grabación en el local.'],
  ['Septiembre 2026', 'Google despega', '151 reseñas de cinco estrellas y 18.107 personas viendo su ficha.'],
  ['Noviembre 2026', 'Las redes funcionan', '432.490 visualizaciones y 2.457 seguidores en TikTok.'],
];

const Duda = ({ q, a, open = false }: { q: string; a: string; open?: boolean }) => (
  <details open={open} className="card group p-5">
    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[18px] font-semibold [&::-webkit-details-marker]:hidden">
      {q}<span aria-hidden className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-naranja text-[22px] leading-none text-ink transition-transform group-open:rotate-45">+</span>
    </summary>
    <p className="mt-3 text-[17px] text-gris">{a}</p>
  </details>
);

const Marca = ({ si }: { si: boolean }) => si
  ? <span className="mx-auto grid h-9 w-9 place-items-center rounded-full bg-naranja text-ink" aria-label="Sí"><Icon name="check" className="h-5 w-5" /></span>
  : <span className="mx-auto grid h-9 w-9 place-items-center rounded-full border border-line text-[18px] text-muted" aria-label="No">–</span>;

export default function Home() {
  const opiniones: [number, string, string][] = [
    [3, '¿Funciona de verdad?', '/img/testimonio-3.webp'],
    [4, '¿Vais a estar cuando os necesite?', '/img/testimonio-4.webp'],
    [2, '¿Me fío de una agencia que empieza?', '/img/testimonio-2.webp'],
  ];
  return (
    <>
      <Nav />
      <Reveal />
      <main id="contenido" className="pagina-clara">
        {/* ── ARRIBA: todo lo necesario para decidir ── */}
        <section aria-labelledby="t-hero" className="rejilla relative px-4 pb-16 pt-8 sm:px-6 md:pb-24">
          <div className="mx-auto grid max-w-wrap items-start gap-10 lg:grid-cols-[.95fr_1.05fr]">
            {/* Carrusel de fotos */}
            <div className="order-2 lg:sticky lg:top-28 lg:order-none"><Galeria fotos={FOTOS} /></div>

            <div>
              <p className="etiqueta">Marketing para restauración y ocio en Almería</p>
              <h1 id="t-hero" className="mt-5 text-[clamp(2.2rem,4.6vw,3.8rem)]">En invierno tu local no tiene por qué <span className="text-naranja">estar vacío</span></h1>
              <p className="mt-5 max-w-[44ch] text-[clamp(1.1rem,1.6vw,1.3rem)] leading-[1.5] text-gris">
                Grabamos tus vídeos, los publicamos en tus redes y cuidamos tu ficha de Google para que te lleguen clientes.
              </p>

              {/* Formulario arriba del todo (above the fold), con las garantías debajo */}
              <div id="plan" className="card mt-6 scroll-mt-28 p-5 ring-1 ring-naranja/50 shadow-[0_0_80px_-30px_rgba(240,78,23,.55)] sm:p-7">
                <p className="text-[15px] font-semibold uppercase tracking-[.08em] text-naranja">Regalo</p>
                <p className="mt-1 text-[clamp(1.3rem,2.2vw,1.6rem)] font-semibold leading-snug">Llévate gratis el Kit 100 reseñas en 90 días</p>
                <p className="mt-1 text-[15px] text-gris">El sistema con el que A Lo Cubano pasó de 12 a 151 reseñas. Contesta 10 preguntas rápidas.</p>
                <div className="mt-5"><FormPlan /></div>
                <ul className="mt-5 grid gap-1.5 border-t border-line pt-4 text-[15px] text-gris">
                  {['Gratis y sin compromiso', 'Te contestamos en menos de 24 h', 'Si facturas más de 200.000 €, revisión frente a tu competencia incluida'].map((t) => (
                    <li key={t} className="flex items-start gap-2"><Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-naranja" />{t}</li>
                  ))}
                </ul>
              </div>

              {/* Beneficios */}
              <ul className="mt-7 grid gap-3">
                {BENEFICIOS.map(([t, d]) => (
                  <li key={t} className="flex gap-3">
                    <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-naranja text-ink"><Icon name="check" className="h-4 w-4" /></span>
                    <span><b className="block text-[18px] font-semibold">{t}</b><span className="text-[16px] text-gris">{d}</span></span>
                  </li>
                ))}
              </ul>

              {/* Oferta + llamada a la acción */}
              <div className="card mt-8 p-6 ring-1 ring-naranja/50 shadow-[0_0_80px_-30px_rgba(240,78,23,.55)]">
                <p className="text-[15px] font-semibold uppercase tracking-[.08em] text-gris">Para empezar</p>
                <p className="mt-2 text-[clamp(1.3rem,2.2vw,1.6rem)] font-semibold leading-snug">Una campaña en tu local para que te vean ya: vídeos, stories y publicaciones listos para tus redes.</p>
                <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                  <a href={WA_HOLA} target="_blank" rel="noopener" className="btn btn-whatsapp flex-1"><WhatsIcon className="h-7 w-7" /> Quiero llenar mi local</a>
                  <a href="#plan" className="btn btn-linea">Quiero el kit gratis</a>
                </div>
                {/* Quitar el riesgo */}
                <p className="mt-4 flex items-start gap-2 text-[15px] text-gris"><Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-naranja" />Campaña única, sin permanencia. Te contestamos en menos de 24 h y te decimos qué haríamos, sin compromiso.</p>
              </div>

              {/* Dudas que frenan la compra */}
              <div className="mt-6 grid gap-2">
                {DUDAS_ARRIBA.map(([q, a]) => <Duda key={q} q={q} a={a} />)}
              </div>
            </div>
          </div>
        </section>

        {/* ── OPINIONES (cada una responde a una duda) ── */}
        <section aria-labelledby="t-opiniones" className="border-t border-line px-4 py-20 sm:px-6 md:py-24">
          <div className="mx-auto max-w-wrap">
            <p className="etiqueta">Opiniones</p>
            <h2 id="t-opiniones" data-reveal className="mt-5 text-[clamp(2.2rem,5vw,4rem)]">Lo que dicen <span className="text-naranja">nuestros clientes</span></h2>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {opiniones.map(([n, duda, foto]) => {
                const t = testimonials.find((x) => x.n === n)!;
                return (
                  <figure key={n} data-reveal className="card m-0 flex flex-col p-7">
                    <p className="text-[15px] font-semibold uppercase tracking-[.06em] text-naranja-osc">{duda}</p>
                    <blockquote className="m-0 mt-4 flex-1 text-[clamp(1.2rem,1.8vw,1.35rem)] font-medium leading-[1.45]">«{t.a}»</blockquote>
                    <figcaption className="mt-6 flex items-center gap-3">
                      <img src={foto} alt="" loading="lazy" className="h-12 w-12 rounded-full object-cover object-top" />
                      <span><b className="block text-[16px]">Manuel</b><span className="text-[15px] text-gris">Dueño de A Lo Cubano</span></span>
                    </figcaption>
                  </figure>
                );
              })}
            </div>
            <a href="/caso/" className="btn btn-linea mt-8">Ver sus vídeos y el caso completo</a>
          </div>
        </section>

        {/* ── RESULTADOS (autoridad) ── */}
        <section aria-labelledby="t-cifras" className="border-t border-line px-4 py-20 sm:px-6 md:py-24">
          <div className="mx-auto max-w-wrap">
            <p className="etiqueta">Resultados reales</p>
            <h2 id="t-cifras" data-reveal className="mt-5 max-w-[16ch] text-[clamp(2.2rem,5vw,4rem)]">Más gente les encuentra <span className="text-naranja">en Google</span></h2>
            <p data-reveal className="mt-5 max-w-[40ch] text-[19px] text-gris">A Lo Cubano, restaurante en Roquetas de Mar, de julio a noviembre de 2026.</p>
            <div className="mt-10 grid gap-4 lg:grid-cols-3">
              <div data-reveal className="card relative overflow-hidden p-8 ring-1 ring-naranja/50 shadow-[0_0_90px_-30px_rgba(240,78,23,.6)] sm:p-10 lg:col-span-2 lg:row-span-2">
                <p className="flex items-center gap-3 text-[18px] font-semibold text-gris">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-naranja text-ink"><Icon name="estrella" className="h-6 w-6" /></span>En Google
                </p>
                <p className="head mt-8 text-[clamp(4rem,10vw,7.5rem)] leading-none text-naranja"><CountUp to={18107} step={1000} k prefix="+" /></p>
                <p className="mt-3 text-[clamp(1.3rem,2.2vw,1.7rem)] font-semibold">personas vieron su ficha de Google</p>
                <div className="mt-10 grid gap-6 border-t border-line pt-8 sm:grid-cols-3">
                  {[
                    [<CountUp key="r" to={151} from={12} step={10} prefix="+" />, 'reseñas de 5 estrellas', 'empezó con 12'],
                    [<CountUp key="ru" to={607} step={100} prefix="+" />, 'pidieron la ruta para ir', 'con Google Maps'],
                    [<CountUp key="ll" to={133} step={10} prefix="+" />, 'llamaron por teléfono', 'desde su ficha'],
                  ].map(([v, l, n], i) => (
                    <div key={i}>
                      <p className="head text-[clamp(2.4rem,4vw,3.2rem)] leading-none">{v}</p>
                      <p className="mt-2 text-[18px] font-semibold leading-snug">{l}</p>
                      <p className="text-[16px] text-gris">{n}</p>
                    </div>
                  ))}
                </div>
              </div>
              {[
                [<CountUp key="v" to={432490} step={10000} k prefix="+" />, 'visualizaciones en TikTok'],
                [<CountUp key="s" to={2457} step={100} prefix="+" />, 'seguidores en TikTok, desde cero'],
              ].map(([v, l], i) => (
                <div key={i} data-reveal className="card flex flex-col justify-between p-8">
                  <p className="text-[17px] font-semibold text-gris">En TikTok</p>
                  <div className="mt-8">
                    <p className="head text-[clamp(2.8rem,4.6vw,3.8rem)] leading-none text-naranja">{v}</p>
                    <p className="mt-3 text-[19px] font-medium leading-snug text-gris">{l}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── PARA QUIÉN ES ── */}
        <section aria-labelledby="t-para" className="border-t border-line px-4 py-20 sm:px-6 md:py-24">
          <div className="mx-auto grid max-w-wrap gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="etiqueta">Para quién es</p>
              <h2 id="t-para" data-reveal className="mt-5 text-[clamp(2.2rem,5vw,4rem)]">Esto es <span className="text-naranja">para ti</span> si…</h2>
              <p data-reveal className="mt-5 max-w-[36ch] text-[19px] text-gris">No es culpa de tu cocina ni de tu servicio. Es que en invierno no te ven.</p>
            </div>
            <ul className="grid gap-3">
              {PARA_TI.map((p) => (
                <li key={p} data-reveal className="card flex items-center gap-4 p-5 text-[18px] font-semibold">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-naranja text-ink"><Icon name="check" className="h-5 w-5" /></span>{p}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── CÓMO FUNCIONA ── */}
        <section aria-labelledby="t-pasos" className="border-t border-line px-4 py-20 sm:px-6 md:py-24">
          <div className="mx-auto max-w-wrap">
            <p className="etiqueta">Cómo funciona</p>
            <h2 id="t-pasos" data-reveal className="mt-5 text-[clamp(2.2rem,5vw,4rem)]">De la primera llamada<br />al <span className="text-naranja">local lleno</span></h2>
            <p data-reveal className="mt-5 max-w-[40ch] text-[19px] text-gris">Cuatro pasos, cada mes. Lo que funciona se repite y lo que no, se cambia.</p>
            {/* Camino en vertical: las tarjetas van de un lado a otro y una flecha curva lleva de cada paso al siguiente */}
            <ol className="mx-auto mt-12 flex max-w-[920px] flex-col">
              {PASOS.map(([t, d], i) => (
                <li key={t} data-reveal className="flex flex-col">
                  <div className={`card flex w-full items-start gap-6 p-8 md:w-[78%] ${i % 2 ? 'md:self-end' : 'md:self-start'}`}>
                    <span className="head shrink-0 text-[3.6rem] leading-[.95] text-naranja">0{i + 1}</span>
                    <div>
                      <h3 className="text-[1.6rem]">{t}</h3>
                      <p className="mt-2 text-[18px] text-gris">{d}</p>
                    </div>
                  </div>
                  {i < PASOS.length - 1 && (
                    <svg aria-hidden viewBox="0 0 240 110" fill="none" stroke="currentColor" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round"
                      className={`my-1 h-[90px] w-[200px] text-naranja md:h-[110px] md:w-[240px] ${i % 2 ? 'self-start -scale-x-100 md:ml-[30%]' : 'self-end md:mr-[30%]'}`}>
                      <path d="M30 8 C 10 40, 60 62, 120 52 S 210 40, 206 92" />
                      <path d="M188 80 L206 96 L222 76" />
                    </svg>
                  )}
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ── RUMBO FRENTE A LAS ALTERNATIVAS ── */}
        <section aria-labelledby="t-compara" className="border-t border-line px-4 py-20 sm:px-6 md:py-24">
          <div className="mx-auto max-w-[980px]">
            <p className="etiqueta">Por qué Rumbo</p>
            <h2 id="t-compara" data-reveal className="mt-5 text-[clamp(2.2rem,5vw,4rem)]">Hacerlo tú, una agencia cualquiera <span className="text-naranja">o Rumbo</span></h2>
            <div data-reveal className="card mt-10 overflow-x-auto p-2 sm:p-4">
              <table className="w-full min-w-[560px] border-collapse text-left text-[17px]">
                <thead>
                  <tr className="border-b border-line">
                    <th className="p-4 font-semibold text-gris"><span className="sr-only">Qué</span></th>
                    <th className="p-4 text-center font-semibold text-gris">Hacerlo tú</th>
                    <th className="p-4 text-center font-semibold text-gris">Agencia cualquiera</th>
                    <th className="rounded-t-2xl bg-naranja/10 p-4 text-center text-[19px] font-bold text-naranja">Rumbo</th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARA.map(([q, a, b, c]) => (
                    <tr key={q} className="border-b border-line last:border-0">
                      <td className="p-4 font-medium">{q}</td>
                      <td className="p-4"><Marca si={a} /></td>
                      <td className="p-4"><Marca si={b} /></td>
                      <td className="bg-naranja/10 p-4"><Marca si={c} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* ── QUÉ ESPERAR Y CUÁNDO ── */}
        <section aria-labelledby="t-camino" className="border-t border-line px-4 py-20 sm:px-6 md:py-24">
          <div className="mx-auto max-w-wrap">
            <p className="etiqueta">Qué esperar</p>
            <h2 id="t-camino" data-reveal className="mt-5 text-[clamp(2.2rem,5vw,4rem)]">Así fue el camino de <span className="text-naranja">A Lo Cubano</span></h2>
            <p data-reveal className="mt-5 max-w-[46ch] text-[19px] text-gris">El primer mes se nota en la presencia. El movimiento de clientes suele llegar entre el segundo y el tercer mes.</p>
            <ol className="relative mt-12 grid gap-4 md:grid-cols-3">
              <span aria-hidden className="absolute left-0 right-0 top-[22px] hidden h-[3px] rounded bg-gradient-to-r from-naranja/30 via-naranja to-naranja md:block" />
              {CAMINO.map(([fecha, t, d]) => (
                <li key={fecha} data-reveal className="relative">
                  <span className="relative z-10 grid h-11 w-11 place-items-center rounded-full bg-naranja text-ink shadow-[0_0_0_6px_#fff]"><Icon name="check" className="h-5 w-5" /></span>
                  <div className="card mt-5 p-7">
                    <p className="text-[15px] font-semibold uppercase tracking-[.06em] text-naranja-osc">{fecha}</p>
                    <h3 className="mt-2 text-[1.6rem]">{t}</h3>
                    <p className="mt-2 text-[17px] text-gris">{d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ── SERVICIOS ── */}
        <section id="servicios" aria-labelledby="t-servicios" className="border-t border-line px-4 py-20 sm:px-6 md:py-24">
          <div className="mx-auto max-w-wrap">
            <p className="etiqueta">Servicios</p>
            <h2 id="t-servicios" data-reveal className="mt-5 text-[clamp(2.2rem,5vw,4rem)]">Todo lo que tu local necesita<br /><span className="text-naranja">en redes y en Google</span></h2>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              {servicePages.map((s) => (
                <a key={s.slug} href={`/${s.slug}/`} data-reveal className="card flex flex-col p-8 transition-transform hover:-translate-y-1">
                  <span className="grid h-14 w-14 place-items-center rounded-2xl bg-naranja text-ink"><Icon name={s.icon} className="h-7 w-7" /></span>
                  <b className="head mt-6 block text-[clamp(1.7rem,3vw,2.3rem)]">{s.name}</b>
                  <span className="mt-2 block text-[18px] text-gris">{s.short}</span>
                  <span className="mt-4 inline-flex items-center gap-2 text-[17px] font-bold">Ver qué incluye <Icon name="flecha" className="h-5 w-5" /></span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* ── PAQUETES ── */}
        <section id="paquetes" aria-labelledby="t-paquetes" className="border-t border-line px-4 py-20 sm:px-6 md:py-24">
          <div className="mx-auto max-w-wrap">
            <p className="etiqueta">Paquetes</p>
            <h2 id="t-paquetes" data-reveal className="mt-5 text-[clamp(2.2rem,5vw,4rem)]">Tres paquetes.<br /><span className="text-naranja">Elige cómo empezar.</span></h2>
            <p data-reveal className="mt-5 max-w-[40ch] text-[19px] text-gris">Empieza con una campaña o quédate con nosotros tres meses. En todos vamos a tu local a grabar. Escríbenos y te pasamos el precio.</p>
            <div className="mt-10 grid gap-4 lg:grid-cols-3">
              {plans.map((p) => (
                <article key={p.id} data-reveal className={`card relative flex flex-col p-8 ${p.rec ? 'ring-1 ring-naranja/60 shadow-[0_0_90px_-30px_rgba(240,78,23,.7)]' : ''}`}>
                  {p.rec && <span className="absolute right-6 top-6 rounded-full bg-naranja px-4 py-1.5 text-[14px] font-bold text-ink">Recomendado</span>}
                  <p className="text-[15px] font-semibold uppercase tracking-[.08em] text-gris">{p.kicker}</p>
                  <h3 className="mt-3 text-[2rem]">{p.name}</h3>
                  <ul className="mb-8 mt-6 grid gap-3 border-t border-line pt-6">
                    {p.items.map((it) => (
                      <li key={it} className="flex gap-3 text-[18px]"><Icon name="check" className="mt-1 h-5 w-5 shrink-0 text-naranja" />{it}</li>
                    ))}
                  </ul>
                  <a href={wa(`Hola, tengo un local en Almería y me interesa el paquete ${p.name}.`)} target="_blank" rel="noopener"
                    className={`btn mt-auto ${p.rec ? 'btn-whatsapp' : 'btn-linea'}`}><WhatsIcon className="h-6 w-6" /> Quiero este paquete</a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ── MÁS PREGUNTAS ── */}
        <section id="dudas" aria-labelledby="t-dudas" className="border-t border-line px-4 py-20 sm:px-6 md:py-24">
          <div className="mx-auto grid max-w-wrap gap-10 lg:grid-cols-[.9fr_1.1fr]">
            <div>
              <p className="etiqueta">Más preguntas</p>
              <h2 id="t-dudas" data-reveal className="mt-5 text-[clamp(2.2rem,5vw,4rem)]">Lo que nos preguntan <span className="text-naranja">los dueños</span></h2>
              <p data-reveal className="mt-5 max-w-[32ch] text-[19px] text-gris">¿Otra pregunta? Escríbenos por WhatsApp y te contestamos.</p>
            </div>
            <div className="grid content-start gap-2">
              {[...DUDAS_ARRIBA, ...DUDAS_ABAJO].map(([q, a], i) => <Duda key={q} q={q} a={a} open={i === 3} />)}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
