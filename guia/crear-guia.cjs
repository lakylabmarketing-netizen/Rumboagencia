// Genera la guía regalo en Word (guia/) y PDF (public/guia/) con los dibujos de pizarra.
// Uso: node guia/pizarra/capturar.cjs && node guia/crear-guia.cjs
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const { Document, Packer, Paragraph, TextRun, ImageRun, HeadingLevel, AlignmentType, Header, Footer,
  PageNumber, PageBreak, LevelFormat, BorderStyle } = require('docx');

const img = n => new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 200, after: 200 },
  children: [new ImageRun({ type: 'png', data: fs.readFileSync(path.join(__dirname, 'pizarra', `dibujo-${n}.png`)),
    transformation: { width: 600, height: 340 } })] });
const p = (t, o = {}) => new Paragraph({ spacing: { after: 140 }, children: [new TextRun({ text: t, ...o })] });
const rich = parts => new Paragraph({ spacing: { after: 140 }, children: parts.map(([t, b]) => new TextRun({ text: t, bold: !!b })) });
const h1 = t => new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun(t)] });
const li = t => new Paragraph({ numbering: { reference: 'v', level: 0 }, spacing: { after: 80 }, children: [new TextRun(t)] });
const salto = () => new Paragraph({ children: [new PageBreak()] });

const cuerpo = [
  new Paragraph({ heading: HeadingLevel.TITLE, children: [new TextRun('Más clientes desde Google sin pagar publicidad')] }),
  p('Guía práctica para negocios locales de Almería', { size: 28, color: '555555' }),
  img(1),
  p('Cuando alguien busca «dónde comer», «peluquería cerca» o «clínica dental» en tu zona, Google enseña primero los negocios con más reseñas buenas y la ficha más completa. Esta guía te explica, paso a paso, cómo conseguirlo tú.'),
  salto(),
  h1('Lo que consiguió un restaurante de Roquetas'),
  img(2),
  rich([['A Lo Cubano pasó de '], ['12 a 151 reseñas de 5 estrellas', 1], [' en tres meses. En ese tiempo '], ['18.107 personas', 1], [' vieron su ficha de Google y '], ['607', 1], [' pidieron cómo llegar al local.']]),
  p('Datos reales de su Perfil de Empresa de Google, de julio a septiembre de 2026.', { size: 18, color: '666666' }),
  salto(),
  h1('¿Cuánto dinero te trae Google?'),
  p('Entra en tu Perfil de Empresa de Google, en «Rendimiento», y apunta tus números del último mes:'),
  img(3),
  li('A: personas que pidieron cómo llegar.'), li('B: llamadas desde la ficha.'),
  li('C: de cada 10 personas, cuántas acaban comprando.'), li('D: lo que gasta de media un cliente.'),
  p('En el ejemplo, 3 de cada 10 y 25 € de gasto son supuestos para hacer la cuenta.', { size: 18, color: '666666' }),
  p('Cuantas más reseñas tengas, más personas piden cómo llegar y llaman. Así se consigue:'),
  salto(),
  h1('Paso 1. Deja tu ficha perfecta'),
  img(4),
  p('Antes de pedir reseñas, revisa estos cinco puntos. Una ficha incompleta pierde clientes aunque tenga buenas reseñas.'),
  salto(),
  h1('Pasos 2 y 3. Pide la reseña en persona y con un QR'),
  img(5),
  p('Pídela en el mejor momento: al cobrar o al terminar el servicio, cuando el cliente está contento. Usa siempre la misma frase y enséñale el QR.'),
  p('Crea el QR desde tu Perfil de Empresa («Pedir reseñas») y ponlo en la mesa, el mostrador o el ticket. Después de la visita, mándale el enlace por WhatsApp.'),
  salto(),
  h1('Pasos 4 y 5. Responde a todas y conviértelas en vídeos'),
  img(6),
  p('Contesta todas las reseñas, buenas y malas, con el nombre de la persona. Google lo tiene en cuenta y los clientes lo ven.'),
  p('Graba vídeos cortos leyendo tus mejores reseñas o con un cliente contando por qué vuelve, y súbelos a Instagram, TikTok y a la ficha.'),
  p('Importante: nunca regales nada a cambio de una reseña. Va contra las normas de Google y te pueden quitar las reseñas.', { bold: true }),
  salto(),
  h1('Tu plan de 30 días'),
  img(7),
  p('Haz un paso cada semana. Al terminar el mes, vuelve a hacer la cuenta de la página 3 y compara.'),
  salto(),
  h1('¿Prefieres que lo hagamos nosotros?'),
  img(8),
  li('Si tu negocio factura más de 200.000 € al año, te preparamos gratis un plan de 90 días hecho para ti.'),
  li('Tus primeros vídeos publicados en 7 días.'),
  li('Garantía de 1 mes.'),
  p(''),
  rich([['Pídelo en '], ['rumboagencia.info', 1], [' o por WhatsApp en el '], ['+34 624 91 15 99', 1], ['.']]),
];

const doc = new Document({
  creator: 'Rumbo', title: 'Más clientes desde Google sin pagar publicidad',
  styles: {
    default: { document: { run: { font: 'Arial', size: 23 } } },
    paragraphStyles: [
      { id: 'Title', name: 'Title', basedOn: 'Normal', run: { font: 'Arial', size: 52, bold: true }, paragraph: { spacing: { before: 0, after: 120 }, keepNext: true } },
      { id: 'Heading1', name: 'Heading 1', basedOn: 'Normal', next: 'Normal', quickFormat: true, run: { font: 'Arial', size: 34, bold: true }, paragraph: { spacing: { before: 0, after: 160 }, keepNext: true, outlineLevel: 0 } },
    ],
  },
  numbering: { config: [{ reference: 'v', levels: [{ level: 0, format: LevelFormat.BULLET, text: '•', alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 540, hanging: 300 } } } }] }] },
  sections: [{
    properties: { page: { margin: { top: 1300, bottom: 1200, left: 1200, right: 1200 } } },
    headers: { default: new Header({ children: [new Paragraph({ border: { bottom: { style: BorderStyle.SINGLE, size: 4, color: 'CCCCCC', space: 4 } }, children: [new TextRun({ text: 'Rumbo', bold: true, size: 26 })] })] }) },
    footers: { default: new Footer({ children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun({ text: 'rumboagencia.info  ·  ', size: 18, color: '777777' }), new TextRun({ children: [PageNumber.CURRENT], size: 18, color: '777777' })] })] }) },
    children: cuerpo,
  }],
});

(async () => {
  const docx = path.join(__dirname, 'mas-clientes-desde-google.docx');
  fs.writeFileSync(docx, await Packer.toBuffer(doc));
  const out = path.join(__dirname, '..', 'public', 'guia');
  execFileSync('soffice', ['--headless', '--convert-to', 'pdf', '--outdir', out, docx], { stdio: 'ignore' });
  console.log('Guía generada:', docx, 'y', path.join(out, 'mas-clientes-desde-google.pdf'));
})();
