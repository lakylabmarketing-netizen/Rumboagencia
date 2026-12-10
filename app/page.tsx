import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import Icon, { WhatsIcon } from '@/components/Icon';
import Reveal from '@/components/Reveal';
import CountUp from '@/components/CountUp';
import FormPlan from '@/components/FormPlan';
import { WA_HOLA, plans, servicePages, testimonials, wa } from '@/lib/content';

// Página de venta: arriba (antes de hacer scroll) todo lo necesario para decidir; debajo, pruebas y explicación.

// Reseñas reales de A Lo Cubano en Google (capturas enviadas por el equipo). [archivo, ancho, alto, texto alternativo]
const RESENAS: [string, number, number, string][] = [
  ['r1', 512, 426, 'Dai Perdomo, 5 estrellas: «Nuestra experiencia en este lugar fue excelente de principio a fin. La comida estaba deliciosa…»'],
  ['r2', 481, 288, 'Yusimi Domenech García, 5 estrellas: «Fue una experiencia maravillosa desde el buen trato del personal y su cariño hasta la riquísima comida…»'],
  ['r3', 511, 392, 'Maidelys Barreto Oliver, 5 estrellas: «¡Una maravilla de restaurante cubano! La comida está buenísima…»'],
  ['r4', 512, 202, 'Sybiem NiNo, 5 estrellas: «Hemos comido de lujo. Los dueños un amor, súper serviciales. Me sentí como en casa.»'],
  ['r5', 472, 250, 'Marii Martinez, 5 estrellas: «El sitio es tranquilo, con un buen ambiente y con una comida increíble… 10/10. Super recomendado.»'],
  ['r6', 467, 317, 'Isma VR, 5 estrellas: «¡Una experiencia de 5 estrellas de principio a fin!… Pidan los tamales.»'],
  ['r7', 488, 265, 'Leonides Canuet, 5 estrellas: «He descubierto este sitio hoy y me ha parecido maravilloso… Volveré sin dudas.»'],
  ['r8', 467, 332, 'Anhelina, 5 estrellas: «¡Es increíblemente delicioso!… ¡El mojito es insuperable! ¡Recomiendo mucho este restaurante!»'],
  ['r9', 487, 238, 'Juan Hernández, 5 estrellas: «Vine con mi familia a comer y nos hemos quedado impresionados, todo de 10.»'],
];

const DUDAS_ARRIBA = [
  ['¿Tengo que salir yo en los vídeos?', 'No. Se puede grabar todo centrado en tu local, tus platos y tu espacio. Lo decides antes de grabar.'],
  ['Nunca he grabado un vídeo. ¿Es un problema?', 'No. Nosotros llevamos el guion y la cámara, y te decimos qué hacer en cada toma.'],
  ['¿Hay permanencia?', 'Campaña es una campaña única. Presencia y Marca son paquetes de tres meses.'],
];

const DUDAS_ABAJO = [
  ['¿Cuánto cuesta?', 'Depende del paquete que elijas. Escríbenos por WhatsApp y te pasamos el precio sin compromiso.'],
  ['¿Cuándo voy a notar algo?', 'El primer mes se nota en la presencia: publicas de forma constante. El movimiento de clientes suele llegar entre el segundo y el tercer mes.'],
  ['¿Qué tipo de negocios lleváis?', 'Negocios locales de Almería: restaurantes, tiendas, clínicas, gimnasios, talleres… Trabajamos sobre todo con negocios que facturan más de 200.000 € al año.'],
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
        {/* ── ARRIBA: una pregunta, una prueba y un botón (above the fold) ── */}
        <section aria-labelledby="t-hero" className="hero-fondo relative overflow-hidden px-4 pb-14 pt-6 sm:px-6 md:pb-20">
          {/* Fotos del equipo a los lados (en ordenador) */}
          <figure className="pointer-events-none absolute bottom-0 left-[max(0px,calc(50%-760px))] m-0 hidden lg:block">
            <img src="/img/equipo-1.webp" alt="Esteban, de Rumbo" width={640} height={853} className="foto-equipo h-[440px] w-auto xl:h-[500px]" />
            <figcaption className="absolute bottom-10 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-white/90 px-4 py-1.5 text-center text-[15px] font-semibold shadow-[0_10px_30px_-15px_rgba(0,0,0,.4)]">Esteban <span className="font-normal text-gris">· Rumbo</span></figcaption>
          </figure>
          <figure className="pointer-events-none absolute bottom-0 right-[max(0px,calc(50%-760px))] m-0 hidden lg:block">
            <img src="/img/equipo-2.webp" alt="Eneko, de Rumbo" width={640} height={772} className="foto-equipo h-[440px] w-auto xl:h-[500px]" />
            <figcaption className="absolute bottom-10 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-white/90 px-4 py-1.5 text-center text-[15px] font-semibold shadow-[0_10px_30px_-15px_rgba(0,0,0,.4)]">Eneko <span className="font-normal text-gris">· Rumbo</span></figcaption>
          </figure>

          <div className="relative mx-auto max-w-[820px] text-center">
            {/* En móvil, las dos caras pequeñas arriba */}
            <div className="mb-5 flex justify-center -space-x-3 lg:hidden">
              <img src="/img/equipo-1.webp" alt="Esteban" width={64} height={64} className="h-16 w-16 rounded-full object-cover object-top ring-4 ring-white" />
              <img src="/img/equipo-2.webp" alt="Eneko" width={64} height={64} className="h-16 w-16 rounded-full object-cover object-top ring-4 ring-white" />
            </div>
            <p className="-mt-2 mb-4 text-[14px] font-semibold text-gris lg:hidden">Esteban y Eneko</p>
            <p className="etiqueta whitespace-nowrap text-[13px] sm:text-[15px]">Marketing para negocios locales · Almería</p>
            <h1 id="t-hero" className="mt-6 text-[clamp(2.3rem,5.4vw,4rem)] uppercase leading-[1.02]">¿Quieres más clientes <span className="text-naranja">en tu negocio?</span></h1>
            <p className="mx-auto mt-5 max-w-[40ch] text-[clamp(1.1rem,1.7vw,1.3rem)] leading-[1.45] text-gris">
              Llevamos a un restaurante de Roquetas de <b className="text-current">12 a 151 reseñas</b> y a <b className="text-current">18.000 personas</b> viendo su ficha de Google en tres meses.
            </p>
            {/* Prueba social real: reseñas de A Lo Cubano y la frase de Manuel */}
            <div className="mx-auto mt-7 flex max-w-[560px] items-center gap-4 rounded-3xl border border-line bg-white/80 p-4 text-left shadow-[0_20px_60px_-35px_rgba(0,0,0,.35)] backdrop-blur">
              <img src="/img/manuel-cara.webp" alt="Manuel, dueño de A Lo Cubano" width={64} height={64} className="h-16 w-16 shrink-0 rounded-full object-cover" />
              <div>
                <p className="flex flex-wrap items-center gap-x-2 text-[15px] font-semibold"><span className="tracking-[.1em] text-[#F5B400]" aria-label="5 estrellas">★★★★★</span><span className="whitespace-nowrap">151 reseñas en Google</span></p>
                <p className="mt-1 text-[16px] leading-snug">«Estamos repletos de clientes que vienen a vernos por las redes.»</p>
                <p className="mt-1 text-[14px] text-gris">Manuel, dueño de A Lo Cubano (Roquetas de Mar)</p>
              </div>
            </div>
            <a href="#plan" className="btn btn-naranja mt-7 w-full max-w-[520px] justify-center !px-8 text-[clamp(1.15rem,2vw,1.4rem)] uppercase">Quiero más clientes</a>
            {/* Quitar el riesgo, justo debajo del botón */}
            <ul className="mt-5 flex flex-wrap justify-center gap-x-6 gap-y-2 text-[15px] text-gris">
              {['Gratis y sin compromiso', 'Respuesta en 24 h', 'Primeros vídeos en 7 días'].map((t) => (
                <li key={t} className="flex items-center gap-2"><Icon name="check" className="h-4 w-4 text-naranja" />{t}</li>
              ))}
            </ul>

          </div>
        </section>

        {/* ── PARED DE RESEÑAS (prueba social justo después de la portada) ── */}
        <section aria-labelledby="t-resenas" className="px-4 pb-16 pt-4 sm:px-6 md:pb-20">
          <div className="mx-auto max-w-6xl">
            <div className="text-center">
              <p className="flex items-center justify-center gap-2 text-[16px] font-semibold"><span className="tracking-[.1em] text-[#F5B400]" aria-hidden>★★★★★</span> Reseñas reales en Google</p>
              <h2 id="t-resenas" className="mx-auto mt-3 max-w-[22ch] text-[clamp(1.9rem,4vw,3rem)]">Así hablan de <span className="text-naranja">A Lo Cubano</span> sus clientes</h2>
            </div>
            {/* Vídeo testimonio de Manuel: solo se descarga al darle al play */}
            <div className="mx-auto mt-10 grid max-w-4xl items-center gap-8 md:grid-cols-[minmax(0,320px)_1fr]">
              <figure className="m-0 mx-auto w-full max-w-[320px]">
                <video controls preload="none" playsInline poster="/img/testimonio-3.webp" className="aspect-[9/16] w-full rounded-3xl bg-black object-cover shadow-[0_30px_70px_-35px_rgba(0,0,0,.6)]" aria-label="Vídeo: Manuel, dueño de A Lo Cubano, cuenta qué ha cambiado en tres meses">
                  <source src="/video/testimonio-3.mp4" type="video/mp4" />
                </video>
              </figure>
              <div className="text-center md:text-left">
                <p className="text-[15px] font-semibold uppercase tracking-[.08em] text-naranja">Vídeo · 1 min</p>
                <p className="mt-3 text-[17px] text-gris">Le preguntamos a Manuel qué ha cambiado en estos tres meses:</p>
                <blockquote className="m-0 mt-3 text-[clamp(1.5rem,3vw,2.1rem)] font-semibold leading-tight">«Estamos repletos de clientes que vienen a vernos por las redes.»</blockquote>
                <p className="mt-4 text-[16px] text-gris">Manuel, dueño de A Lo Cubano (Roquetas de Mar)</p>
              </div>
            </div>

            {/* En móvil se deslizan de lado (se ve asomar la siguiente); en ordenador, muro en columnas */}
            <div className="-mx-4 mt-8 flex snap-x snap-mandatory items-start gap-3 overflow-x-auto px-4 pb-3 [scrollbar-width:none] sm:mx-0 sm:mt-10 sm:block sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0 sm:[column-fill:_balance] sm:columns-2 lg:columns-3">
              {RESENAS.map(([r, w, h, alt]) => (
                <figure key={r} className="m-0 w-[84%] shrink-0 snap-center overflow-hidden rounded-2xl border border-line bg-white p-2 shadow-[0_18px_40px_-30px_rgba(0,0,0,.4)] sm:mb-4 sm:w-auto sm:break-inside-avoid">
                  <img src={`/img/resenas/${r}.webp`} alt={alt} width={w} height={h} loading="lazy" className="h-auto w-full" />
                </figure>
              ))}
            </div>
            <p className="mt-2 text-center text-[14px] text-gris sm:hidden">Desliza para ver más →</p>
            <div className="mt-8 text-center">
              <a href="#plan" className="btn btn-naranja w-full max-w-[420px] justify-center uppercase">Quiero lo mismo en mi negocio</a>
            </div>
          </div>
        </section>

        {/* ── REGALO + FORMULARIO QUE FILTRA ── */}
        <section id="plan" aria-labelledby="t-plan" className="scroll-mt-24 border-t border-line px-4 py-16 sm:px-6 md:py-20">
          <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_1.15fr] lg:items-start">
            <div>
              <p className="etiqueta">Regalo</p>
              <h2 id="t-plan" className="mt-5 text-[clamp(2rem,4.4vw,3.4rem)]">Llévate gratis el Kit <span className="text-naranja">100 reseñas en 90 días</span></h2>
              <p className="mt-5 max-w-[46ch] text-[18px] text-gris">Contesta 10 preguntas rápidas sobre tu negocio y descárgalo al momento.</p>
              <ul className="mt-6 grid gap-2 text-[17px]">
                {['Test: la nota de tu ficha de Google, sobre 100', 'Lo que se lleva tu competencia', 'Frases para pedir la reseña y 15 respuestas para copiar', '30 ideas de vídeo con la primera frase escrita', 'Plan de 90 días y carteles con tu QR para imprimir'].map((t) => (
                  <li key={t} className="flex gap-3"><Icon name="check" className="mt-1 h-4 w-4 shrink-0 text-naranja" />{t}</li>
                ))}
              </ul>
              <p className="card mt-7 p-5 text-[16px]"><b>¿Facturas más de 200.000 € al año?</b> Además revisamos a mano tu ficha frente a tus 3 competidores y te damos un plan de 90 días para tu negocio, en una llamada de 20 minutos.</p>
              <p className="mt-6 text-[16px] text-gris">¿Prefieres hablar ya? <a href={WA_HOLA} target="_blank" rel="noopener" className="font-semibold text-current underline underline-offset-4">Escríbenos por WhatsApp</a>.</p>
            </div>
            <div className="card p-6 ring-1 ring-naranja/50 shadow-[0_0_80px_-30px_rgba(240,78,23,.55)] sm:p-8"><FormPlan /></div>
          </div>
          <div className="mx-auto mt-12 grid max-w-6xl gap-2 md:grid-cols-3">
            {DUDAS_ARRIBA.map(([q, a]) => <Duda key={q} q={q} a={a} />)}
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
