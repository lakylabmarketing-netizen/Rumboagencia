// Genera public/guia/mas-clientes-desde-google.pdf a partir de guia/mas-clientes-desde-google.html.
// Uso: node scripts/guia-pdf.mjs   (necesita Playwright instalado en el equipo)
import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { resolve } from 'node:path';

// Playwright puede estar instalado de forma global en el equipo
const require = createRequire(import.meta.url);
let pw;
try { pw = require('playwright'); } catch { pw = require(execSync('npm root -g').toString().trim() + '/playwright'); }
const { chromium } = pw;

mkdirSync('public/guia', { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto('file://' + resolve('guia/mas-clientes-desde-google.html'), { waitUntil: 'networkidle' });
await page.pdf({ path: 'public/guia/mas-clientes-desde-google.pdf', format: 'A4', printBackground: true, margin: { top: 0, right: 0, bottom: 0, left: 0 } });
await browser.close();
console.log('Guía generada en public/guia/mas-clientes-desde-google.pdf');
