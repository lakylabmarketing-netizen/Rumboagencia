// Genera el «Kit 100 reseñas en 90 días» en Word (guia/) y PDF (public/guia/).
// Uso: NODE_PATH=$(npm root -g) node guia/pizarra/capturar.cjs && node guia/crear-guia.cjs
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const { Document, Packer, Paragraph, TextRun, ImageRun, HeadingLevel, AlignmentType, Header, Footer,
  PageNumber, PageBreak, LevelFormat, BorderStyle, Table, TableRow, TableCell, WidthType, ShadingType,
  VerticalAlign, ExternalHyperlink } = require('docx');

const NOMBRE = 'kit-100-resenas';
const ANCHO = 9506; // ancho útil A4 con márgenes de 1200
const GRIS = '666666';

// ---------- piezas ----------
const img = (n, w = 600) => new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 120, after: 200 },
  children: [new ImageRun({ type: 'png', data: fs.readFileSync(path.join(__dirname, 'pizarra', `dibujo-${n}.png`)),
    transformation: { width: w, height: Math.round(w * 0.567) } })] });
const p = (t, o = {}) => new Paragraph({ spacing: { after: 140 }, children: [new TextRun({ text: t, ...o })] });
const nota = t => p(t, { size: 18, color: GRIS });
const rich = (parts, o = {}) => new Paragraph({ spacing: { after: 140 }, ...o,
  children: parts.map(x => typeof x === 'string' ? new TextRun(x) : new TextRun({ text: x[0], bold: true })) });
const h1 = t => new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun(t)] });
const h2 = t => new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun(t)] });
const li = (t, ref = 'v') => new Paragraph({ numbering: { reference: ref, level: 0 }, spacing: { after: 80 },
  children: typeof t === 'string' ? [new TextRun(t)] : t.map(x => typeof x === 'string' ? new TextRun(x) : new TextRun({ text: x[0], bold: true })) });
const cita = t => new Paragraph({ spacing: { before: 60, after: 160 }, indent: { left: 360 },
  border: { left: { style: BorderStyle.SINGLE, size: 18, color: '999999', space: 10 } },
  children: [new TextRun({ text: t, italics: true })] });
const salto = () => new Paragraph({ children: [new PageBreak()] });

const borde = { style: BorderStyle.SINGLE, size: 4, color: 'BBBBBB' };
const bordes = { top: borde, bottom: borde, left: borde, right: borde };
const celda = (t, w, o = {}) => new TableCell({ width: { size: w, type: WidthType.DXA }, borders: o.borders || bordes,
  verticalAlign: o.v || VerticalAlign.CENTER,
  shading: o.fill ? { fill: o.fill, type: ShadingType.CLEAR, color: 'auto' } : undefined,
  margins: { top: 90, bottom: 90, left: 120, right: 120 },
  children: (Array.isArray(t) ? t : [t]).map(x => x instanceof Paragraph ? x :
    new Paragraph({ alignment: o.align, children: [new TextRun({ text: String(x), bold: o.bold, size: o.size })] })) });
const tabla = (anchos, filas, cab = true) => new Table({ width: { size: anchos.reduce((a, b) => a + b), type: WidthType.DXA },
  columnWidths: anchos, rows: filas.map((f, i) => new TableRow({ tableHeader: cab && i === 0,
    children: f.map((t, j) => celda(t, anchos[j], cab && i === 0 ? { bold: true, fill: 'EFEFEF' } : {})) })) });

// ---------- contenido ----------
const TEST = [
  ['Tu ficha de Google', [
    'La categoría principal es exacta (por ejemplo «Restaurante cubano», no solo «Restaurante») y tienes categorías secundarias.',
    'El nombre es el real del negocio, sin palabras de relleno.',
    'El horario es correcto, también en festivos y en verano.',
    'El teléfono de la ficha se coge siempre.',
    'Hay un enlace a tu web, a reservas o a WhatsApp, y funciona.',
    'El pin del mapa lleva justo a tu puerta.',
    'La descripción explica qué haces, para quién y en qué zona.',
    'Tienes más de 20 fotos reales: local, equipo, productos y clientes.',
    'Has subido alguna foto nueva en los últimos 7 días.',
    'La carta, los productos o los servicios están en la ficha, con precios.',
    'Los atributos están marcados (terraza, accesible, pago con tarjeta, aparcamiento…).',
    'Has publicado una novedad u oferta en la ficha en el último mes.',
    'Las preguntas de la ficha están contestadas.' ]],
  ['Tus reseñas', [
    'Tienes más de 50 reseñas.',
    'Tu nota media es de 4,5 o más.',
    'Has recibido alguna reseña en los últimos 7 días.',
    'Respondes a todas las reseñas, también a las malas.',
    'Tienes un QR o un enlace directo para pedir reseñas.' ]],
  ['Tu equipo y tus redes', [
    'Tu equipo pide la reseña cada día, a todos los clientes.',
    'Publicas en Instagram o TikTok al menos 2 veces por semana.' ]],
];

const RESP_BUENAS = [
  '¡Gracias, [nombre]! Nos alegra mucho que te gustara [lo que menciona]. Te esperamos pronto.',
  'Qué bien leer esto, [nombre]. Se lo pasamos a todo el equipo, que se lo ha currado. ¡Hasta la próxima!',
  'Gracias por venir y por tomarte un minuto para contarlo. La próxima vez prueba [otro producto o servicio], que también gusta mucho.',
  '[Nombre], muchas gracias. Que vuelvan los clientes de [pueblo o barrio] es lo que más nos gusta.',
  'Gracias de corazón. [Nombre del empleado] se alegrará mucho cuando lo lea.',
  'Nos encanta que lo hayas pasado bien con [familia, amigos, tu pareja]. Aquí tenéis vuestra casa.',
  'Gracias, [nombre]. Para cualquier cosa nos tienes en el [teléfono o WhatsApp].',
  '¡Gracias! Si te gustó [lo que menciona], atento a nuestras redes: cada semana enseñamos novedades.',
  'Gracias por confiar en nosotros, [nombre]. Para un negocio pequeño como el nuestro, cada reseña cuenta mucho.',
  'Mil gracias. Comentarios así nos dan fuerza para seguir mejorando cada día.',
];
const RESP_MALAS = [
  ['Cuando tienen razón (un fallo real)', 'Hola, [nombre]. Tienes razón y lo sentimos: [el fallo] no es lo normal en nuestra casa. Ya lo hemos hablado con el equipo para que no se repita. Nos gustaría compensarte: escríbenos al [teléfono] y lo hablamos.'],
  ['Cuando se quejan de la espera', 'Hola, [nombre]. Sentimos la espera de ese día; tuvimos [mucha gente o una baja] y no estuvimos a la altura. Para tu próxima visita, te recomendamos [reservar o venir a cierta hora]. Gracias por decírnoslo.'],
  ['Cuando se quejan del precio', 'Hola, [nombre]. Gracias por tu opinión. Trabajamos con [producto de calidad, producto local, lo que sea cierto] y eso se nota en el precio. Aun así, tenemos [opción más económica] por si te apetece probar.'],
  ['Cuando la reseña es injusta', 'Hola, [nombre]. Sentimos que te llevaras esa impresión. [Explica el dato real, sin discutir: horario, lo que pasó]. Si quieres, escríbenos al [teléfono] y lo vemos con calma.'],
  ['Cuando no te consta que sea cliente', 'Hola. No encontramos ninguna visita o reserva con estos datos. Si has estado con nosotros, escríbenos al [teléfono] y lo aclaramos.'],
];

const IDEAS = {
  'Hostelería': [
    ['Lo más pedido', '«Esto es lo que más nos piden y nadie se va sin probarlo.»'],
    ['La reseña leída', '«Una clienta nos escribió esto ayer…» (lees la reseña y enseñas el plato).'],
    ['Detrás de la barra', '«Así preparamos [plato] desde las 8 de la mañana.»'],
    ['El precio', '«Lo que puedes comer aquí por menos de 15 €.»'],
    ['El cliente que vuelve', '«Él viene todos los viernes. Le hemos preguntado por qué.»'],
    ['El secreto', '«El truco de nuestro [plato] que nadie conoce.»'],
    ['Plan en el pueblo', '«Si vienes a [pueblo] este fin de semana, no te vayas sin esto.»'],
    ['El equipo', '«Te presento a quien hace [plato] desde hace 10 años.»'],
    ['Antes de abrir', '«Lo que pasa en un restaurante una hora antes de abrir.»'],
    ['Lo nuevo', '«Lo hemos probado toda la semana y ya está en la carta.»'] ],
  'Tiendas y comercio': [
    ['Lo que más se vende', '«Esto es lo que más se lleva la gente esta semana.»'],
    ['Antes y después', '«Así entró y así salió» (arreglo, regalo, conjunto…).'],
    ['El consejo', '«El error que comete casi todo el mundo al comprar [producto].»'],
    ['La reseña leída', '«Un cliente nos dejó esto en Google…»'],
    ['La novedad', '«Acaba de llegar y solo tenemos [número].»'],
    ['El regalo', '«Si no sabes qué regalar por menos de 30 €, mira esto.»'],
    ['El dueño', '«Por qué abrí una tienda en [pueblo] hace [años] años.»'],
    ['Comparación', '«El barato frente al bueno: te enseño la diferencia.»'],
    ['El pedido raro', '«Lo más raro que nos han pedido esta semana.»'],
    ['El cliente fiel', '«Ella lleva [años] años comprando aquí. Le hemos preguntado por qué.»'] ],
  'Servicios (clínica, peluquería, taller, gimnasio…)': [
    ['La pregunta frecuente', '«La pregunta que más nos hacen y nadie te contesta claro.»'],
    ['Antes y después', '«Así llegó [cliente o coche o pelo] y así se fue.» (Con su permiso.)'],
    ['El mito', '«No, [creencia típica del sector] no es verdad. Te explico por qué.»'],
    ['La reseña leída', '«Esto nos escribió [nombre] después de su visita.»'],
    ['El precio claro', '«Lo que cuesta de verdad [servicio] y de qué depende.»'],
    ['El error caro', '«El error que te sale más caro si no lo revisas a tiempo.»'],
    ['El equipo', '«Te presento a quien te va a atender.»'],
    ['Un día con nosotros', '«Así es un lunes en [negocio].»'],
    ['La señal', '«Si te pasa esto, ven a vernos antes de que vaya a más.»'],
    ['El cliente contento', '«Le hemos preguntado a [nombre] qué le diría a alguien que duda.»'] ],
};

const ANCHO_TEST = [700, 7406, 1400];
const filasTest = [['Nº', 'Pregunta', 'Sí = 5']];
let n = 0;
for (const [grupo, qs] of TEST) {
  filasTest.push([new Paragraph({ children: [] }), new Paragraph({ children: [new TextRun({ text: grupo, bold: true })] }), new Paragraph({ children: [] })]);
  for (const q of qs) filasTest.push([String(++n), q, '☐']);
}

const cartel = (titulo, sub, tam) => [
  new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 200, after: 120 }, children: [new TextRun({ text: titulo, bold: true, size: tam })] }),
  new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 200 }, children: [new TextRun({ text: sub, size: Math.round(tam * 0.5) })] }),
];
const huecoQR = (alto) => new Table({ width: { size: alto, type: WidthType.DXA }, columnWidths: [alto], alignment: AlignmentType.CENTER,
  rows: [new TableRow({ height: { value: alto, rule: 'exact' }, children: [new TableCell({ width: { size: alto, type: WidthType.DXA },
    verticalAlign: VerticalAlign.CENTER,
    borders: { top: { style: BorderStyle.DASHED, size: 8, color: '888888' }, bottom: { style: BorderStyle.DASHED, size: 8, color: '888888' },
      left: { style: BorderStyle.DASHED, size: 8, color: '888888' }, right: { style: BorderStyle.DASHED, size: 8, color: '888888' } },
    children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: 'Pega aquí tu QR', color: '888888' })] })] })] })] });

const tarjeta = () => celda([
  new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 60 }, children: [new TextRun({ text: '¿Qué tal tu visita?', bold: true, size: 26 })] }),
  new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 60 }, children: [new TextRun({ text: 'Cuéntalo en Google. Tardas un minuto.', size: 18 })] }),
  new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 120 }, children: [new TextRun({ text: '[ tu QR ]', color: '888888', size: 18 })] }),
], ANCHO / 2, { borders: { top: { style: BorderStyle.DASHED, size: 4, color: 'AAAAAA' }, bottom: { style: BorderStyle.DASHED, size: 4, color: 'AAAAAA' }, left: { style: BorderStyle.DASHED, size: 4, color: 'AAAAAA' }, right: { style: BorderStyle.DASHED, size: 4, color: 'AAAAAA' } } });

const cuerpo = [
  // Portada
  new Paragraph({ heading: HeadingLevel.TITLE, children: [new TextRun('Kit 100 reseñas en 90 días')] }),
  p('El sistema con el que un restaurante de Roquetas pasó de 12 a 151 reseñas de 5 estrellas en tres meses. Listo para copiar en tu negocio.', { size: 28, color: '444444' }),
  img(1),
  h2('Qué hay en este kit'),
  li('Test: la nota de tu ficha de Google, sobre 100.'),
  li('Lo que se lleva tu competencia (y cuánto te trae Google a ti).'),
  li('Las frases exactas para pedir la reseña, por sector.'),
  li('15 respuestas a reseñas, buenas y malas, para copiar.'),
  li('Cómo implicar a tu equipo.'),
  li('30 ideas de vídeo con la primera frase ya escrita.'),
  li('Plan de 90 días, semana a semana.'),
  li('Carteles y tarjetas con tu QR, para imprimir.'),
  salto(),

  // Caso
  h1('1. Funciona en Almería: el caso de A Lo Cubano'),
  rich(['A Lo Cubano es un restaurante de Roquetas de Mar. En tres meses pasó de ', ['12 a 151 reseñas de 5 estrellas'], '. En ese tiempo ', ['18.107 personas'], ' vieron su ficha de Google y ', ['607'], ' pidieron cómo llegar al local.']),
  cita('«Estamos repletos de clientes que vienen a vernos por las redes.» Manuel, dueño de A Lo Cubano.'),
  p('No pagó publicidad. Hizo lo que tienes en este kit, todos los días, sin saltarse ninguno.'),
  nota('Datos reales de su Perfil de Empresa de Google, de julio a septiembre de 2026.'),
  salto(),

  // Test
  h1('2. Test: ¿qué nota tiene tu ficha de Google?'),
  p('Abre tu Perfil de Empresa de Google y contesta con sinceridad. Cada «sí» vale 5 puntos.'),
  tabla(ANCHO_TEST, filasTest),
  p(''),
  h2('Tu resultado'),
  tabla([2200, 7306], [
    ['Puntos', 'Qué significa'],
    ['0 a 40', 'Urgente. Estás perdiendo clientes cada día: te buscan, ven tu ficha y se van a otro.'],
    ['45 a 70', 'Mejorable. Te encuentran, pero tu competencia se lleva a muchos. Empieza por los «no» del principio.'],
    ['75 a 100', 'Bien. Ahora toca coger ritmo: más reseñas cada semana y vídeos con ellas.'],
  ]),
  salto(),

  // Competencia
  h1('3. Lo que se lleva tu competencia'),
  img(10, 440),
  p('Busca en Google Maps lo que buscaría un cliente: tu sector y tu pueblo (por ejemplo «peluquería Roquetas de Mar»). Apunta los tres primeros que salen y compáralos contigo.'),
  tabla([2906, 1650, 1650, 1650, 1650], [
    ['Negocio', 'Reseñas', 'Nota', 'Fotos', 'Última reseña'],
    ['Tú', '', '', '', ''], ['1.º', '', '', '', ''], ['2.º', '', '', '', ''], ['3.º', '', '', '', ''],
  ]),
  p(''),
  rich([['Tu objetivo de 90 días: '], 'las reseñas del primero menos las tuyas. Si él tiene 310 y tú 23, te faltan 287. No hace falta alcanzarle en tres meses; con acercarte, empiezas a quitarle clientes.']),
  nota('Las cifras del dibujo son un ejemplo.'),
  h2('¿Y cuánto dinero te trae Google a ti?'),
  p('En tu Perfil de Empresa, en «Rendimiento», mira los números del último mes:'),
  tabla([1000, 6006, 2500], [
    ['', 'Dato', 'Tu número'],
    ['A', 'Personas que pidieron cómo llegar', ''],
    ['B', 'Llamadas desde la ficha', ''],
    ['C', 'De cada 10 personas, cuántas acaban comprando', ''],
    ['D', 'Lo que gasta de media un cliente', '€'],
    ['', '(A + B) × C ÷ 10 × D = lo que te trae Google al mes', '€'],
  ]),
  nota('Ejemplo: 740 personas × 3 de cada 10 × 25 € = 5.550 €. La proporción y el gasto del ejemplo son supuestos.'),
  salto(),

  // Pedir
  h1('4. Las frases exactas para pedir la reseña'),
  img(5, 520),
  p('Pide la reseña a todos los clientes, no solo a los que ves contentos. Hazlo en el mejor momento: al cobrar o al terminar el servicio. Y enseña siempre el QR.'),
  h2('En persona'),
  rich([['Hostelería: ']]), cita('«¿Qué tal todo? Nos ayudas muchísimo si lo cuentas en Google. Es este QR, tardas un minuto.»'),
  rich([['Tiendas: ']]), cita('«Si te ha resultado útil la visita, cuéntalo en Google. Para una tienda de barrio como la nuestra, es lo que más nos ayuda.»'),
  rich([['Servicios: ']]), cita('«Antes de que te vayas: ¿nos dejas tu opinión en Google? Mucha gente nos elige por lo que escriben otros clientes.»'),
  h2('Por WhatsApp, el mismo día'),
  cita('«Hola, [nombre]. Gracias por venir hoy a [negocio]. ¿Nos cuentas qué tal en Google? Aquí tienes el enlace: [enlace]. ¡Gracias!»'),
  h2('Las normas de Google (léelas)'),
  li('Nunca des nada a cambio de una reseña: ni descuentos, ni regalos, ni sorteos.'),
  li('Pide a todos por igual. No pidas reseñas solo a los clientes contentos.'),
  li('Ni tu familia ni tu equipo deben dejarte reseñas.'),
  nota('Si no se cumplen, Google puede borrar las reseñas o limitar la ficha.'),
  salto(),

  // Responder
  h1('5. Respuestas para copiar'),
  p('Responde a todas en menos de 48 horas, con el nombre de la persona. Cambia lo que va entre corchetes.'),
  h2('10 respuestas a reseñas buenas'),
  ...RESP_BUENAS.map(t => li(t, 'n1')),
  h2('5 respuestas a reseñas malas'),
  p('Regla de oro: no discutas nunca. Quien lee tu respuesta no es el cliente enfadado, son los próximos clientes.'),
  ...RESP_MALAS.flatMap(([t, r]) => [rich([[t]], { spacing: { before: 120, after: 60 } }), cita(r)]),
  nota('Si una reseña es falsa o incumple las normas, puedes denunciarla a Google desde tu ficha.'),
  salto(),

  // Equipo
  h1('6. Cómo implicar a tu equipo'),
  li([['Explícales el porqué: '], 'más reseñas son más clientes, y más clientes es un negocio que va bien para todos.']),
  li([['Enséñales una sola frase '], '(la de la página anterior) y practicadla un día.']),
  li([['Pon un marcador en la pared '], 'con cuántas veces ha pedido la reseña cada uno esa semana.']),
  li([['Premia al que más pide, '], 'nunca por el número de estrellas ni de reseñas que entren.']),
  li([['Cada lunes, 5 minutos: '], 'lee al equipo las mejores reseñas de la semana, con su nombre si los mencionan.']),
  salto(),

  // Ideas de vídeo
  h1('7. 30 ideas de vídeo con la primera frase escrita'),
  p('Las reseñas te traen clientes desde Google; los vídeos te traen clientes desde Instagram y TikTok. Graba con el móvil, en vertical, y empieza con la frase tal cual.'),
  ...Object.entries(IDEAS).flatMap(([sector, ideas]) => [h2(sector),
    tabla([2600, 6906], [['Idea', 'Primera frase'], ...ideas])]),
  salto(),

  // Plan 90 días
  h1('8. Plan de 90 días'),
  img(13, 520),
  tabla([1500, 8006], [
    ['Semana', 'Qué hacer'],
    ['1', 'Haz el test. Arregla todos los «no» de la ficha.'],
    ['2', 'Crea tu QR. Imprime los carteles y tarjetas. Enseña la frase al equipo.'],
    ['3', 'Empieza a pedir la reseña a todos. Responde a todas las que entren.'],
    ['4', 'Añade el WhatsApp del mismo día. Pon el marcador del equipo.'],
    ['5 a 8', 'Sube 2 vídeos a la semana con las ideas del punto 7. Una foto nueva a la ficha cada semana.'],
    ['9 a 12', 'Haz vídeos leyendo tus mejores reseñas. Publica una novedad al mes en la ficha. Repite el test y compárate otra vez con tu competencia.'],
  ]),
  p(''),
  p('El objetivo del plan son 100 reseñas nuevas en 90 días. Cuántas consigas depende de cuántos clientes atiendes y de pedirla todos los días. A Lo Cubano consiguió 139 nuevas.', { color: '444444' }),
  salto(),

  // Carteles
  h1('9. Para imprimir: cartel'),
  p('Crea tu QR en tu Perfil de Empresa de Google («Pedir reseñas»), pégalo en el hueco e imprime. Ponlo en la puerta, el mostrador o la caja.'),
  ...cartel('¿Qué tal tu visita?', 'Cuéntalo en Google. Tardas un minuto.', 80),
  huecoQR(4200),
  ...cartel('Gracias por elegirnos', '', 40),
  salto(),
  h1('Para imprimir: tarjetas para la mesa o el ticket'),
  p('Recórtalas por la línea de puntos. Ponlas en las mesas, dentro de las bolsas o grapadas al ticket.'),
  new Table({ width: { size: ANCHO, type: WidthType.DXA }, columnWidths: [ANCHO / 2, ANCHO / 2],
    rows: Array.from({ length: 4 }, () => new TableRow({ height: { value: 2700, rule: 'exact' }, children: [tarjeta(), tarjeta()] })) }),
  salto(),

  // CTA
  h1('¿Prefieres que lo hagamos nosotros?'),
  p('Si tu negocio factura más de 200.000 € al año, te regalamos una revisión de tu ficha frente a tus 3 competidores directos, hecha a mano:'),
  li('La nota de tu ficha y la de cada uno de ellos.'),
  li('Dónde te están quitando clientes.'),
  li('Un plan de 90 días hecho para tu negocio.'),
  p('Te lo explicamos en una llamada de 20 minutos. Sin compromiso.'),
  p(''),
  rich(['Pídela en ', ['rumboagencia.info'], ' o por WhatsApp en el ', ['+34 624 91 15 99'], '.']),
  p(''),
  nota('Rumbo · Marketing para negocios locales de Almería'),
];

const doc = new Document({
  creator: 'Rumbo', title: 'Kit 100 reseñas en 90 días',
  styles: {
    default: { document: { run: { font: 'Arial', size: 22 } } },
    paragraphStyles: [
      { id: 'Title', name: 'Title', basedOn: 'Normal', run: { font: 'Arial', size: 56, bold: true }, paragraph: { spacing: { before: 0, after: 120 }, keepNext: true } },
      { id: 'Heading1', name: 'Heading 1', basedOn: 'Normal', next: 'Normal', quickFormat: true, run: { font: 'Arial', size: 34, bold: true }, paragraph: { spacing: { before: 0, after: 160 }, keepNext: true, outlineLevel: 0 } },
      { id: 'Heading2', name: 'Heading 2', basedOn: 'Normal', next: 'Normal', quickFormat: true, run: { font: 'Arial', size: 26, bold: true }, paragraph: { spacing: { before: 240, after: 100 }, keepNext: true, outlineLevel: 1 } },
    ],
  },
  numbering: { config: [
    { reference: 'v', levels: [{ level: 0, format: LevelFormat.BULLET, text: '•', alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 540, hanging: 300 } } } }] },
    { reference: 'n1', levels: [{ level: 0, format: LevelFormat.DECIMAL, text: '%1.', alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 540, hanging: 360 } } } }] },
  ] },
  sections: [{
    properties: { page: { margin: { top: 1300, bottom: 1200, left: 1200, right: 1200 } } },
    headers: { default: new Header({ children: [new Paragraph({ border: { bottom: { style: BorderStyle.SINGLE, size: 4, color: 'CCCCCC', space: 4 } }, children: [new TextRun({ text: 'Rumbo', bold: true, size: 26 })] })] }) },
    footers: { default: new Footer({ children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun({ text: 'Kit 100 reseñas en 90 días  ·  rumboagencia.info  ·  ', size: 18, color: '777777' }), new TextRun({ children: [PageNumber.CURRENT], size: 18, color: '777777' })] })] }) },
    children: cuerpo,
  }],
});

(async () => {
  const docx = path.join(__dirname, `${NOMBRE}.docx`);
  fs.writeFileSync(docx, await Packer.toBuffer(doc));
  const out = path.join(__dirname, '..', 'public', 'guia');
  fs.mkdirSync(out, { recursive: true });
  execFileSync('soffice', ['--headless', '--convert-to', 'pdf', '--outdir', out, docx], { stdio: 'ignore' });
  console.log('Kit generado:', docx, 'y', path.join(out, `${NOMBRE}.pdf`));
})();
