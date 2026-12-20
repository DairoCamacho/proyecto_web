/**
 * Script de Sincronización del Catálogo de Actividades y Combos desde Google Sheets
 *
 * Uso:
 *   yarn sync:catalog
 *   node scripts/sync-catalog.js [--sheet-id=<ID>]
 */

const fs = require('fs');
const path = require('path');
const https = require('https');
const http = require('http');
const zlib = require('zlib');
const { URL } = require('url');
const { z } = require('zod');

// No se usan tasas de cambio: la hoja de Google Sheets es la única fuente de verdad.

// Cargar variables de entorno desde .env manualmente para no requerir dependencias externas
function loadEnv() {
  const envPath = path.resolve(__dirname, '../.env');
  if (fs.existsSync(envPath)) {
    const lines = fs.readFileSync(envPath, 'utf-8').split(/\r?\n/);
    lines.forEach(line => {
      const match = line.match(/^\s*([\w.-]+)\s*=\s*(.*)?\s*$/);
      if (match) {
        const key = match[1];
        let value = match[2] || '';
        if (value.startsWith('"') && value.endsWith('"')) {
          value = value.slice(1, -1);
        }
        if (!process.env[key]) {
          process.env[key] = value.trim();
        }
      }
    });
  }
}

loadEnv();

// Iconos válidos soportados por iconMap en componentes
const VALID_ICONS = new Set([
  'FileText', 'WineOff', 'Shield', 'Route', 'ClipboardList', 'Droplets',
  'Mountain', 'Gauge', 'Eye', 'Truck', 'Infinity', 'Flame', 'Target',
  'ShieldCheck', 'Shirt', 'Users', 'Trees', 'Waves', 'Utensils', 'Bike',
  'UserCheck', 'Camera', 'Zap', 'AlertTriangle', 'CheckCircle', 'Sandwich',
  'CreditCard', 'Baby', 'HardHat', 'Soup', 'WavesLadder', 'CircleParking', 'Bubbles'
]);

// Mapeo contextual para palabras clave si no se especifica icono o no es válido
function resolveIcon(rawIcon, text, defaultFallback = 'Zap') {
  if (rawIcon && VALID_ICONS.has(rawIcon.trim())) {
    return rawIcon.trim();
  }

  const lower = (text || '').toLowerCase();
  if (lower.includes('almuerzo') || lower.includes('fiambre') || lower.includes('snack') || lower.includes('fruta')) return 'Sandwich';
  if (lower.includes('sopa') || lower.includes('comida') || lower.includes('campesino')) return 'Soup';
  if (lower.includes('casco')) return 'HardHat';
  if (lower.includes('seguro') || lower.includes('póliza') || lower.includes('asistencia')) return 'ShieldCheck';
  if (lower.includes('guía') || lower.includes('instructor') || lower.includes('piloto')) return 'UserCheck';
  if (lower.includes('foto') || lower.includes('cámara') || lower.includes('video')) return 'Camera';
  if (lower.includes('cuatrimoto') || lower.includes('moto') || lower.includes('bici')) return 'Bike';
  if (lower.includes('buggy') || lower.includes('carro') || lower.includes('auto') || lower.includes('transporte')) return 'Truck';
  if (lower.includes('piscina') || lower.includes('alberca')) return 'WavesLadder';
  if (lower.includes('parqueadero') || lower.includes('parking')) return 'CircleParking';
  if (lower.includes('charco') || lower.includes('burbuja') || lower.includes('cascada')) return 'Bubbles';
  if (lower.includes('río') || lower.includes('agua')) return 'Droplets';
  if (lower.includes('balsa') || lower.includes('rafting') || lower.includes('kayak') || lower.includes('embalse') || lower.includes('lancha')) return 'Waves';
  if (lower.includes('montaña') || lower.includes('roca') || lower.includes('sendero') || lower.includes('terreno')) return 'Mountain';
  if (lower.includes('edad') || lower.includes('pago') || lower.includes('tarjeta') || lower.includes('documento')) return 'CreditCard';
  if (lower.includes('menor') || lower.includes('niño') || lower.includes('familiar')) return 'Baby';
  if (lower.includes('ropa') || lower.includes('zapato') || lower.includes('calzado') || lower.includes('vestido')) return 'Shirt';
  if (lower.includes('alcohol') || lower.includes('droga') || lower.includes('sustancia')) return 'WineOff';
  if (lower.includes('café') || lower.includes('bebida')) return 'Utensils';
  if (lower.includes('vista') || lower.includes('mirador') || lower.includes('panorámica') || lower.includes('mural') || lower.includes('arte')) return 'Eye';

  return defaultFallback;
}

// Parser de CSV estándar conforme a RFC 4180 con detección inteligente de fila de cabecera
function parseCsv(content) {
  const rows = [];
  let currentRow = [];
  let currentCell = '';
  let insideQuotes = false;

  for (let i = 0; i < content.length; i++) {
    const char = content[i];
    const nextChar = content[i + 1];

    if (char === '"') {
      if (insideQuotes && nextChar === '"') {
        currentCell += '"';
        i++; // Saltar comilla escapada
      } else {
        insideQuotes = !insideQuotes;
      }
    } else if (char === ',' && !insideQuotes) {
      currentRow.push(currentCell.trim());
      currentCell = '';
    } else if ((char === '\r' || char === '\n') && !insideQuotes) {
      if (char === '\r' && nextChar === '\n') {
        i++;
      }
      currentRow.push(currentCell.trim());
      if (currentRow.length > 1 || (currentRow.length === 1 && currentRow[0] !== '')) {
        rows.push(currentRow);
      }
      currentRow = [];
      currentCell = '';
    } else {
      currentCell += char;
    }
  }

  if (currentCell.length > 0 || currentRow.length > 0) {
    currentRow.push(currentCell.trim());
    if (currentRow.length > 1 || (currentRow.length === 1 && currentRow[0] !== '')) {
      rows.push(currentRow);
    }
  }

  if (rows.length < 2) {
    throw new Error('El archivo CSV no contiene suficientes filas.');
  }

  return rowsToObjects(rows);
}

// Convertir una matriz de filas (CSV o XLSX) en objetos usando la fila de encabezados detectada
function rowsToObjects(rows) {
  if (rows.length < 2) {
    throw new Error('La hoja no contiene suficientes filas.');
  }

  // Localizar la fila de encabezados (que contenga "id" y "destinationId" o "name")
  let headerIndex = rows.findIndex(r => {
    const cleaned = r.map(c => String(c).replace(/^["']|["']$/g, '').trim().toLowerCase());
    return cleaned.includes('id') && (cleaned.includes('destinationid') || cleaned.includes('name'));
  });

  if (headerIndex === -1) {
    // Si no se detecta explícitamente, asumir la fila 0
    headerIndex = 0;
  }

  const headers = rows[headerIndex].map(h => String(h).replace(/^["']|["']$/g, '').trim());
  const data = [];

  for (let r = headerIndex + 1; r < rows.length; r++) {
    const row = rows[r];
    // Ignorar filas totalmente vacías
    if (!row.some(cell => String(cell).length > 0)) continue;

    const obj = {};
    headers.forEach((h, idx) => {
      if (!h) return;
      let val = row[idx] !== undefined ? String(row[idx]) : '';
      if (val.startsWith('"') && val.endsWith('"')) {
        val = val.slice(1, -1);
      }
      obj[h] = val;
    });
    // Solo agregar filas que tengan al menos id o name
    if (obj.id || obj.name) {
      data.push(obj);
    }
  }

  return { headers, data };
}

// Parsers de campos con delimitadores '|'
function parseListWithIcons(raw, defaultFallback = 'CheckCircle') {
  if (!raw) return [];
  return raw
    .split('|')
    .map(item => item.trim())
    .filter(Boolean)
    .map(item => {
      const parts = item.split(':');
      if (parts.length >= 2) {
        const text = parts.slice(0, -1).join(':').trim();
        const iconRaw = parts[parts.length - 1].trim();
        return {
          text,
          icon: resolveIcon(iconRaw, text, defaultFallback)
        };
      } else {
        const text = parts[0].trim();
        return {
          text,
          icon: resolveIcon('', text, defaultFallback)
        };
      }
    });
}

function parseItinerary(raw) {
  if (!raw) return [];
  return raw
    .split('|')
    .map(item => item.trim())
    .filter(Boolean)
    .map((item, index) => {
      const parts = item.split(':');
      if (parts.length >= 3) {
        return {
          time: parts[0].trim() || String(index + 1),
          activity: parts[1].trim(),
          description: parts.slice(2).join(':').trim()
        };
      } else if (parts.length === 2) {
        return {
          time: String(index + 1),
          activity: parts[0].trim(),
          description: parts[1].trim()
        };
      } else {
        return {
          time: String(index + 1),
          activity: `Paso ${index + 1}`,
          description: parts[0].trim()
        };
      }
    });
}

function parseGallery(raw) {
  if (!raw) return [];
  return raw
    .split('|')
    .map(s => s.trim())
    .filter(Boolean);
}

function parseNumberList(raw) {
  if (!raw) return [];
  return raw
    .split('|')
    .map(s => s.trim())
    .filter(Boolean)
    .map(s => parseInt(s, 10))
    .filter(n => !isNaN(n));
}

function parseStringList(raw) {
  if (!raw) return [];
  return raw
    .split('|')
    .map(s => s.trim())
    .filter(Boolean);
}

// Esquema Zod de validación para Tours
const RawTourRowSchema = z.object({
  id: z.string().min(1, 'El ID es obligatorio'),
  destinationId: z.string().min(1, 'El destinationId es obligatorio'),
  category: z.string().min(1, 'La categoría es obligatoria'),
  name: z.string().min(1, 'El nombre de la actividad es obligatorio'),
  shortDescription: z.string().optional().default(''),
  priceCOP: z.string().optional(),
  price: z.string().optional(),
  priceForCouplesCOP: z.string().optional(),
  price2: z.string().optional(),
  priceUSD: z.string().optional().default(''),
  priceForCouplesUSD: z.string().optional().default(''),
  priceEUR: z.string().optional().default(''),
  priceForCouplesEUR: z.string().optional().default(''),
  individual: z.string().optional().default('individual'),
  pareja: z.string().optional().default('pareja'),
  capacidad: z.string().optional().default(''),
  duration: z.string().optional().default(''),
  difficulty: z.string().optional().default('Moderado'),
  image: z.string().optional().default(''),
  features: z.string().optional().default(''),
  fullDescription: z.string().optional().default(''),
  included: z.string().optional().default(''),
  itinerary: z.string().optional().default(''),
  requirements: z.string().optional().default(''),
  gallery: z.string().optional().default('')
});

// Esquema Zod de validación para Combos (Special Services)
const RawComboRowSchema = z.object({
  id: z.string().min(1, 'El ID del combo es obligatorio'),
  destinationId: z.string().min(1, 'El destinationId es obligatorio'),
  category: z.string().min(1, 'La categoría es obligatoria'),
  name: z.string().min(1, 'El nombre del combo es obligatorio'),
  name2: z.string().optional().default(''),
  shortDescription: z.string().optional().default(''),
  priceCOP: z.string().optional(),
  price: z.string().optional(),
  priceForCouplesCOP: z.string().optional(),
  price2: z.string().optional(),
  priceUSD: z.string().optional().default(''),
  priceForCouplesUSD: z.string().optional().default(''),
  priceEUR: z.string().optional().default(''),
  priceForCouplesEUR: z.string().optional().default(''),
  individualPrice: z.string().optional().default(''),
  individual: z.string().optional().default('individual'),
  pareja: z.string().optional().default('pareja'),
  capacidad: z.string().optional().default(''),
  duration: z.string().optional().default(''),
  difficulty: z.string().optional().default('Fácil'),
  image: z.string().optional().default(''),
  fullDescription: z.string().optional().default(''),
  toursPermitidos: z.string().optional().default(''),
  servicePermitidos: z.string().optional().default(''),
  features: z.string().optional().default(''),
  included: z.string().optional().default(''),
  itinerary: z.string().optional().default(''),
  requirements: z.string().optional().default(''),
  gallery: z.string().optional().default('')
});

// Función para descargar HTTP / HTTPS con soporte de redirecciones
function fetchWithRedirects(urlStr, maxRedirects = 5) {
  return new Promise((resolve, reject) => {
    if (maxRedirects <= 0) {
      return reject(new Error('Demasiadas redirecciones HTTP.'));
    }

    const parsedUrl = new URL(urlStr);
    const client = parsedUrl.protocol === 'https:' ? https : http;

    const options = {
      headers: {
        'User-Agent': 'NodeJS/SyncCatalog (4Aventuras)'
      },
      timeout: 15000
    };

    const req = client.get(parsedUrl, options, res => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        const nextUrl = new URL(res.headers.location, parsedUrl).toString();
        return resolve(fetchWithRedirects(nextUrl, maxRedirects - 1));
      }

      if (res.statusCode !== 200) {
        return reject(new Error(`Respuesta HTTP no exitosa: ${res.statusCode} ${res.statusMessage}`));
      }

      let data = '';
      res.setEncoding('utf-8');
      res.on('data', chunk => { data += chunk; });
      res.on('end', () => resolve(data));
    });

    req.on('timeout', () => {
      req.destroy();
      reject(new Error('Timeout de conexión al descargar la hoja de cálculo (15s).'));
    });

    req.on('error', err => reject(err));
  });
}

// Descargar contenido binario (XLSX) con soporte de redirecciones
function fetchBufferWithRedirects(urlStr, maxRedirects = 5) {
  return new Promise((resolve, reject) => {
    if (maxRedirects <= 0) {
      return reject(new Error('Demasiadas redirecciones HTTP.'));
    }

    const parsedUrl = new URL(urlStr);
    const client = parsedUrl.protocol === 'https:' ? https : http;

    const req = client.get(parsedUrl, {
      headers: { 'User-Agent': 'NodeJS/SyncCatalog (4Aventuras)' },
      timeout: 20000
    }, res => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        const nextUrl = new URL(res.headers.location, parsedUrl).toString();
        return resolve(fetchBufferWithRedirects(nextUrl, maxRedirects - 1));
      }
      if (res.statusCode !== 200) {
        return reject(new Error(`Respuesta HTTP no exitosa: ${res.statusCode} ${res.statusMessage}`));
      }
      const chunks = [];
      res.on('data', chunk => chunks.push(chunk));
      res.on('end', () => resolve(Buffer.concat(chunks)));
    });

    req.on('timeout', () => {
      req.destroy();
      reject(new Error('Timeout de conexión al descargar la hoja de cálculo (20s).'));
    });

    req.on('error', err => reject(err));
  });
}

// ------------------------------------------------------------------
// Lectura XLSX sin dependencias: entrega los valores crudos de cada celda.
// Es la única fuente que respeta el TEXTO literal escrito en la hoja, porque
// los endpoints CSV/HTML de Google infieren el tipo de columna y convierten en
// vacío cualquier texto dentro de una columna numérica (p. ej. "3 Puestos").
// ------------------------------------------------------------------
function readZipEntries(buf) {
  let eocd = -1;
  for (let i = buf.length - 22; i >= 0 && i > buf.length - 66000; i--) {
    if (buf.readUInt32LE(i) === 0x06054b50) {
      eocd = i;
      break;
    }
  }
  if (eocd < 0) throw new Error('El archivo XLSX no es un ZIP válido.');

  const count = buf.readUInt16LE(eocd + 10);
  let off = buf.readUInt32LE(eocd + 16);
  const entries = [];

  for (let n = 0; n < count; n++) {
    if (off + 46 > buf.length || buf.readUInt32LE(off) !== 0x02014b50) break;
    const method = buf.readUInt16LE(off + 10);
    const compSize = buf.readUInt32LE(off + 20);
    const nameLen = buf.readUInt16LE(off + 28);
    const extraLen = buf.readUInt16LE(off + 30);
    const commentLen = buf.readUInt16LE(off + 32);
    const localOff = buf.readUInt32LE(off + 42);
    const name = buf.toString('utf8', off + 46, off + 46 + nameLen);
    entries.push({ name, method, compSize, localOff });
    off += 46 + nameLen + extraLen + commentLen;
  }

  const files = {};
  entries.forEach(e => {
    if (e.name.endsWith('/')) return;
    const lh = e.localOff;
    if (lh + 30 > buf.length || buf.readUInt32LE(lh) !== 0x04034b50) return;
    const nameLen = buf.readUInt16LE(lh + 26);
    const extraLen = buf.readUInt16LE(lh + 28);
    const start = lh + 30 + nameLen + extraLen;
    const raw = buf.slice(start, start + e.compSize);
    try {
      files[e.name] = e.method === 0 ? raw : zlib.inflateRawSync(raw);
    } catch (err) {
      // entrada corrupta: se omite
    }
  });

  return files;
}

function xmlUnescape(str) {
  return String(str)
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(parseInt(d, 10)))
    .replace(/&#x([0-9a-fA-F]+);/g, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&amp;/g, '&');
}

function collectTagsText(xml, tag) {
  const out = [];
  const re = new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)</${tag}>`, 'g');
  let m;
  while ((m = re.exec(xml)) !== null) {
    out.push(xmlUnescape(m[1]));
  }
  return out;
}

function parseSharedStrings(xml) {
  if (!xml) return [];
  const strings = [];
  const siRe = /<si(?:\s[^>]*)?>([\s\S]*?)<\/si>/g;
  let m;
  while ((m = siRe.exec(xml)) !== null) {
    strings.push(collectTagsText(m[1], 't').join(''));
  }
  return strings;
}

function columnIndexFromRef(ref) {
  const letters = String(ref).replace(/[^A-Z]/g, '');
  let index = 0;
  for (let i = 0; i < letters.length; i++) {
    index = index * 26 + (letters.charCodeAt(i) - 64);
  }
  return index - 1;
}

function parseXlsxSheetRows(sheetXml, sharedStrings) {
  const rows = [];
  const rowRe = /<row(?:\s[^>]*)?>([\s\S]*?)<\/row>/g;
  let rowMatch;

  while ((rowMatch = rowRe.exec(sheetXml)) !== null) {
    const rowXml = rowMatch[1];
    const cells = [];
    const cellRe = /<c(\s[^>]*)?(?:\/>|>([\s\S]*?)<\/c>)/g;
    let cellMatch;

    while ((cellMatch = cellRe.exec(rowXml)) !== null) {
      const attrs = cellMatch[1] || '';
      const inner = cellMatch[2] || '';
      const refMatch = attrs.match(/r="([A-Z]+\d+)"/);
      const typeMatch = attrs.match(/t="([^"]+)"/);
      const type = typeMatch ? typeMatch[1] : 'n';
      const colIndex = refMatch ? columnIndexFromRef(refMatch[1]) : cells.length;

      let value = '';
      if (type === 'inlineStr') {
        value = collectTagsText(inner, 't').join('');
      } else {
        const vMatch = inner.match(/<v(?:\s[^>]*)?>([\s\S]*?)<\/v>/);
        const raw = vMatch ? xmlUnescape(vMatch[1]) : '';
        if (type === 's') {
          const idx = parseInt(raw, 10);
          value = Number.isInteger(idx) && idx >= 0 && idx < sharedStrings.length ? sharedStrings[idx] : '';
        } else if (type === 'str' || type === 'e') {
          value = raw;
        } else {
          // Celda numérica: se normaliza para no arrastrar el sufijo decimal de Excel ("185.0" -> "185")
          const asNumber = Number(raw);
          value = raw !== '' && Number.isFinite(asNumber) ? String(asNumber) : raw;
        }
      }

      while (cells.length < colIndex) cells.push('');
      cells[colIndex] = value;
    }

    rows.push(cells);
  }

  return rows;
}

function parseXlsxSheetByName(xlsxBuffer, sheetName) {
  const files = readZipEntries(xlsxBuffer);
  const workbook = files['xl/workbook.xml'];
  const rels = files['xl/_rels/workbook.xml.rels'];
  if (!workbook || !rels) throw new Error('El XLSX no contiene workbook.xml.');

  const relsXml = rels.toString('utf8');
  const targets = {};
  const relRe = /<Relationship\s[^>]*Id="([^"]+)"[^>]*Target="([^"]+)"/g;
  let relMatch;
  while ((relMatch = relRe.exec(relsXml)) !== null) {
    targets[relMatch[1]] = relMatch[2].replace(/^\.?\//, '');
  }

  const sheetRe = /<sheet\s[^>]*name="([^"]+)"[^>]*r:id="([^"]+)"/g;
  let targetPath = null;
  let sheetMatch;
  while ((sheetMatch = sheetRe.exec(workbook.toString('utf8'))) !== null) {
    const name = xmlUnescape(sheetMatch[1]);
    if (name.trim().toLowerCase() === sheetName.trim().toLowerCase()) {
      const relTarget = targets[sheetMatch[2]];
      if (relTarget) {
        targetPath = relTarget.startsWith('worksheets/') ? 'xl/' + relTarget : 'xl/' + relTarget;
      }
      break;
    }
  }

  if (!targetPath || !files[targetPath]) {
    throw new Error(`La pestaña '${sheetName}' no existe en la hoja de cálculo.`);
  }

  const sharedStrings = parseSharedStrings(files['xl/sharedStrings.xml'] ? files['xl/sharedStrings.xml'].toString('utf8') : '');
  return parseXlsxSheetRows(files[targetPath].toString('utf8'), sharedStrings);
}

// Descargar o leer los datos de una hoja ('Tours' o 'Combos')
async function getSheetContent(sheetName, templateFilename) {
  const sheetId = process.env.REACT_APP_GOOGLE_SHEET_ID || process.env.GOOGLE_SHEET_ID;

  if (sheetId && sheetId.trim().length > 0) {
    // Fuente principal: XLSX crudo (texto literal tal como se escribió en la hoja)
    const xlsxUrl = `https://docs.google.com/spreadsheets/d/${sheetId.trim()}/export?format=xlsx`;
    try {
      const buffer = await fetchBufferWithRedirects(xlsxUrl);
      const rows = parseXlsxSheetByName(buffer, sheetName);
      const parsed = rowsToObjects(rows);
      if (parsed.data.length > 0) {
        return { ...parsed, source: 'google' };
      }
      console.warn(`[Sync][AVISO] La pestaña '${sheetName}' llegó vacía en XLSX.`);
    } catch (err) {
      console.warn(`[Sync][AVISO] No se pudo leer '${sheetName}' en XLSX: ${err.message}`);
    }

    // Respaldo: CSV de gviz (puede perder texto dentro de columnas numéricas)
    const csvUrl = `https://docs.google.com/spreadsheets/d/${sheetId.trim()}/gviz/tq?tqx=out:csv&sheet=${sheetName}`;
    try {
      const csv = await fetchWithRedirects(csvUrl);
      const parsed = parseCsv(csv);
      console.warn(`[Sync][AVISO] '${sheetName}' se leyó por CSV (gviz) como respaldo.`);
      return { ...parsed, source: 'google' };
    } catch (err) {
      console.warn(`[Sync][AVISO] No se pudo descargar la pestaña '${sheetName}' desde Google Sheets: ${err.message}`);
    }
  }

  const templatePath = path.resolve(__dirname, `../public/templates/${templateFilename}`);
  if (fs.existsSync(templatePath)) {
    const parsed = parseCsv(fs.readFileSync(templatePath, 'utf-8'));
    return { ...parsed, source: 'template' };
  }

  throw new Error(`No se encontró fuente de datos remota ni plantilla en: ${templatePath}`);
}

// Normalizar y formatear precios en COP (pesos colombianos) con soporte para formato abreviado o completo
function formatCop(value) {
  if (!value) return '';
  const trimmed = String(value).trim();
  // Quitar puntos, comas, comillas simples y espacios para ver si queda solo un número
  const digitsOnly = trimmed.replace(/[.,'\s]/g, '');
  if (/^\d+$/.test(digitsOnly)) {
    let num = parseInt(digitsOnly, 10) || 0;
    if (num === 0) return trimmed;
    // Si el número es menor a 10000 (ej: 185, 1190, 1346), la hoja lo expresa en miles.
    // Se completa a su valor real (ej: 185000, 1190000, 1346000).
    // if (num < 10000) {
    //   num = num * 1000;
    // }
    // Formatear con puntos como separadores de miles
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  }
  return trimmed;
}

// Valor de moneda extranjera: se entrega EXACTAMENTE como viene en la hoja.
// Sin conversiones, sin tasas de cambio y sin valores derivados.
function normalizeCurrencyValue(raw) {
  const value = (raw === undefined || raw === null ? '' : String(raw)).trim();
  if (value === '') return undefined;
  if (/^-?\d+(\.\d+)?$/.test(value)) return Number(value);
  return value;
}

// Ensamblar los campos de precio. La hoja de cálculo es la única fuente de verdad:
// un campo vacío queda vacío, y un campo con valor se respeta tal cual llega.
function computePrices(baseCopRaw, couplesCopRaw, usdRaw, couplesUsdRaw, eurRaw, couplesEurRaw) {
  const baseCop = formatCop(baseCopRaw);
  const couplesCop = formatCop(couplesCopRaw) || undefined;

  return {
    priceCOP: baseCop,
    priceForCouplesCOP: couplesCop,
    priceUSD: normalizeCurrencyValue(usdRaw),
    priceForCouplesUSD: normalizeCurrencyValue(couplesUsdRaw),
    priceEUR: normalizeCurrencyValue(eurRaw),
    priceForCouplesEUR: normalizeCurrencyValue(couplesEurRaw),
    // Alias de retrocompatibilidad
    price: baseCop,
    price2: couplesCop
  };
}

async function main() {
  console.log('====================================================');
  console.log('   SINCRONIZADOR DE CATÁLOGO (GOOGLE SHEETS / CSV)  ');
  console.log('====================================================');

  const sheetId = process.env.REACT_APP_GOOGLE_SHEET_ID || process.env.GOOGLE_SHEET_ID;
  if (sheetId) {
    console.log(`[Sync] ID de Google Sheets activo: ${sheetId.trim()}`);
  }

  // ----------------------------------------------------
  // 1. PROCESAMIENTO DE TOURS (ACTIVIDADES)
  // ----------------------------------------------------
  console.log('\n[1/2] Sincronizando Actividades (pestaña Tours)...');
  const toursResult = await getSheetContent('Tours', 'catalogo_actividades_template.csv');
  const rawTours = toursResult.data;
  console.log(`[Sync] ${rawTours.length} filas leídas para Tours (fuente: ${toursResult.source}).`);

  const validatedTours = [];
  const tourErrors = [];

  rawTours.forEach((row, index) => {
    const rowNumber = index + 2;
    const parseResult = RawTourRowSchema.safeParse(row);

    if (!parseResult.success) {
      tourErrors.push(`Fila ${rowNumber} [${row.name || 'Sin nombre'}]: ${parseResult.error.issues.map(i => i.message).join(', ')}`);
      return;
    }

    const data = parseResult.data;
    const numericId = parseInt(data.id, 10);
    if (isNaN(numericId)) {
      tourErrors.push(`Fila ${rowNumber}: El ID "${data.id}" debe ser un número entero válido.`);
      return;
    }

    const basePrice = (data.priceCOP || data.price || '').trim();
    if (!basePrice) {
      tourErrors.push(`Fila ${rowNumber} [${data.name}]: El precio base (priceCOP) es obligatorio.`);
      return;
    }

    const couplesPrice = (data.priceForCouplesCOP || data.price2 || '').trim();
    const prices = computePrices(
      basePrice,
      couplesPrice,
      data.priceUSD,
      data.priceForCouplesUSD,
      data.priceEUR,
      data.priceForCouplesEUR
    );

    const tour = {
      id: numericId,
      destinationId: data.destinationId.trim().toLowerCase(),
      category: data.category.trim().toLowerCase(),
      name: data.name.trim(),
      shortDescription: data.shortDescription.trim(),
      ...prices,
      individual: data.individual.trim() || undefined,
      pareja: data.pareja.trim() || undefined,
      capacidad: data.capacidad.trim() || undefined,
      duration: data.duration.trim() || undefined,
      difficulty: data.difficulty.trim() || 'Moderado',
      image: data.image.trim() || '../img/dosQuebradas.JPG',
      features: parseListWithIcons(data.features, 'Zap'),
      fullDescription: data.fullDescription.trim(),
      included: parseListWithIcons(data.included, 'CheckCircle'),
      itinerary: parseItinerary(data.itinerary),
      requirements: parseListWithIcons(data.requirements, 'AlertTriangle'),
      gallery: parseGallery(data.gallery)
    };

    validatedTours.push(tour);
  });

  if (tourErrors.length > 0) {
    console.error(`\n[Sync][ERROR] Se encontraron ${tourErrors.length} errores en Tours:`);
    tourErrors.forEach(e => console.error(`  - ${e}`));
    throw new Error('La sincronización se detuvo por errores en Tours.');
  }

  // ----------------------------------------------------
  // 2. PROCESAMIENTO DE COMBOS (SPECIAL SERVICES)
  // ----------------------------------------------------
  console.log('\n[2/2] Sincronizando Combos (pestaña Combos)...');
  let combosResult;
  try {
    combosResult = await getSheetContent('Combos', 'catalogo_combos_template.csv');
  } catch (err) {
    console.warn(`[Sync][AVISO] Falló obtención de Combos remota: ${err.message}. Usando plantilla local.`);
    const fallbackPath = path.resolve(__dirname, '../public/templates/catalogo_combos_template.csv');
    combosResult = {
      ...parseCsv(fs.readFileSync(fallbackPath, 'utf-8')),
      source: 'template'
    };
  }

  const rawCombos = combosResult.data;
  console.log(`[Sync] ${rawCombos.length} filas leídas para Combos (fuente: ${combosResult.source}).`);

  let validatedCombos = [];
  const comboErrors = [];

  rawCombos.forEach((row, index) => {
    const rowNumber = index + 2;
    const parseResult = RawComboRowSchema.safeParse(row);

    if (!parseResult.success) {
      comboErrors.push(`Fila ${rowNumber} [${row.name || 'Sin nombre'}]: ${parseResult.error.issues.map(i => i.message).join(', ')}`);
      return;
    }

    const data = parseResult.data;
    const numericId = parseInt(data.id, 10);
    if (isNaN(numericId)) {
      comboErrors.push(`Fila ${rowNumber}: El ID "${data.id}" debe ser un número entero válido.`);
      return;
    }

    const basePrice = (data.priceCOP || data.price || '').trim();
    if (!basePrice) {
      comboErrors.push(`Fila ${rowNumber} [${data.name}]: El precio base (priceCOP) es obligatorio.`);
      return;
    }

    const couplesPrice = (data.priceForCouplesCOP || data.price2 || '').trim();
    const prices = computePrices(
      basePrice,
      couplesPrice,
      data.priceUSD,
      data.priceForCouplesUSD,
      data.priceEUR,
      data.priceForCouplesEUR
    );

    const combo = {
      id: numericId,
      destinationId: data.destinationId.trim().toLowerCase(),
      category: data.category.trim().toLowerCase(),
      name: data.name.trim(),
      name2: (data.name2 || data.name).trim(),
      shortDescription: data.shortDescription.trim(),
      ...prices,
      individualPrice: (data.individualPrice || basePrice).trim(),
      individual: data.individual.trim() || undefined,
      pareja: data.pareja.trim() || undefined,
      capacidad: data.capacidad.trim() || undefined,
      duration: data.duration.trim() || undefined,
      difficulty: data.difficulty.trim() || 'Fácil',
      toursPermitidos: parseNumberList(data.toursPermitidos),
      servicePermitidos: parseStringList(data.servicePermitidos),
      image: data.image.trim() || '../img/dia de sol/6.jpg',
      fullDescription: data.fullDescription.trim(),
      features: parseListWithIcons(data.features, 'Zap'),
      included: parseListWithIcons(data.included, 'CheckCircle'),
      itinerary: parseItinerary(data.itinerary),
      requirements: parseListWithIcons(data.requirements, 'AlertTriangle'),
      gallery: parseGallery(data.gallery)
    };

    validatedCombos.push(combo);
  });

  // Si la pestaña Combos descargada de Google no tiene combos reales (por ejemplo si contiene un borrador de actividades con toursPermitidos vacío),
  // recurrir a la plantilla local para no romper los combos del sitio (Plan Día de Sol)
  const hasRealCombos = validatedCombos.some(c => (c.toursPermitidos && c.toursPermitidos.length > 0) || c.category === 'dia-de-sol' || c.category === 'combo');

  if (comboErrors.length > 0 || validatedCombos.length === 0 || !hasRealCombos) {
    if (combosResult.source === 'google') {
      console.warn(`\n[Sync][AVISO] La pestaña 'Combos' en Google Sheets aún no contiene la estructura o datos de combos (detectadas ${validatedCombos.length} filas sin rutas vinculadas o no clasificadas como combos).`);
      console.warn(`[Sync][AVISO] Utilizando la plantilla local 'catalogo_combos_template.csv' para proteger los combos de la plataforma (ej. Plan Día de Sol).`);
      console.warn(`[Sync][TIP] Copia el contenido de 'public/templates/catalogo_combos_template.csv' en la pestaña 'Combos' de tu Google Sheets para activarla.\n`);

      const templatePath = path.resolve(__dirname, '../public/templates/catalogo_combos_template.csv');
      const fallbackContent = fs.readFileSync(templatePath, 'utf-8');
      const { data: templateCombos } = parseCsv(fallbackContent);
      validatedCombos = [];
      templateCombos.forEach(row => {
        const p = RawComboRowSchema.safeParse(row);
        if (p.success) {
          const d = p.data;
          const prices = computePrices(d.priceCOP || d.price, d.priceForCouplesCOP || d.price2, d.priceUSD, d.priceForCouplesUSD, d.priceEUR, d.priceForCouplesEUR);
          validatedCombos.push({
            id: parseInt(d.id, 10),
            destinationId: d.destinationId.trim().toLowerCase(),
            category: d.category.trim().toLowerCase(),
            name: d.name.trim(),
            name2: (d.name2 || d.name).trim(),
            shortDescription: d.shortDescription.trim(),
            ...prices,
            individualPrice: (d.individualPrice || d.priceCOP || d.price).trim(),
            individual: d.individual.trim() || undefined,
            pareja: d.pareja.trim() || undefined,
            capacidad: d.capacidad.trim() || undefined,
            duration: d.duration.trim() || undefined,
            difficulty: d.difficulty.trim() || 'Fácil',
            toursPermitidos: parseNumberList(d.toursPermitidos),
            servicePermitidos: parseStringList(d.servicePermitidos),
            image: d.image.trim() || '../img/dia de sol/6.jpg',
            fullDescription: d.fullDescription.trim(),
            features: parseListWithIcons(d.features, 'Zap'),
            included: parseListWithIcons(d.included, 'CheckCircle'),
            itinerary: parseItinerary(d.itinerary),
            requirements: parseListWithIcons(d.requirements, 'AlertTriangle'),
            gallery: parseGallery(d.gallery)
          });
        }
      });
    } else {
      console.error(`\n[Sync][ERROR] Se encontraron ${comboErrors.length} errores en Combos:`);
      comboErrors.forEach(e => console.error(`  - ${e}`));
      throw new Error('La sincronización se detuvo por errores en Combos.');
    }
  }

  // ----------------------------------------------------
  // 3. GENERACIÓN ATÓMICA DE ARCHIVOS ESTÁTICOS
  // ----------------------------------------------------
  const outputDir = path.resolve(__dirname, '../src/data');
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  function writeAtomicModule(filenameBase, data, varName) {
    const jsonPath = path.join(outputDir, `${filenameBase}.json`);
    const jsonTmp = path.join(outputDir, `${filenameBase}.json.tmp`);
    fs.writeFileSync(jsonTmp, JSON.stringify(data, null, 2), 'utf-8');
    fs.renameSync(jsonTmp, jsonPath);

    const jsPath = path.join(outputDir, `${filenameBase}.js`);
    const jsTmp = path.join(outputDir, `${filenameBase}.js.tmp`);
    const jsContent = `// Archivo generado automáticamente por scripts/sync-catalog.js\n// NO MODIFICAR DIRECTAMENTE. Edita la hoja de Google Sheets y ejecuta 'yarn sync:catalog'.\n\nconst ${varName} = ${JSON.stringify(data, null, 2)};\n\nexport default ${varName};\n`;
    fs.writeFileSync(jsTmp, jsContent, 'utf-8');
    fs.renameSync(jsTmp, jsPath);

    return { jsonPath, jsPath };
  }

  const toursFiles = writeAtomicModule('tours.generated', validatedTours, 'generatedTours');
  const combosFiles = writeAtomicModule('combos.generated', validatedCombos, 'generatedCombos');

  console.log(`\n✔ Datos sincronizados exitosamente:`);
  console.log(`  - ${toursFiles.jsonPath}`);
  console.log(`  - ${toursFiles.jsPath}`);
  console.log(`  - ${combosFiles.jsonPath}`);
  console.log(`  - ${combosFiles.jsPath}`);

  // Actualización de respaldos locales
  function safeBackupWrite(templateName, content) {
    const templatePath = path.resolve(__dirname, `../public/templates/${templateName}`);
    try {
      fs.writeFileSync(templatePath, content, 'utf-8');
      console.log(`  - ${templatePath} (respaldo sincronizado)`);
    } catch (e) {
      if (e.code === 'EBUSY' || e.code === 'EPERM') {
        console.warn(`\n⚠ [Aviso] No se pudo actualizar '${templateName}' porque está abierto en otra aplicación.`);
      } else {
        throw e;
      }
    }
  }

  // Serializar los datos leídos de la hoja para respaldarlos como plantilla local
  function dataToCsv(headers, data) {
    const escapeCell = (cell) => {
      const value = cell === undefined || cell === null ? '' : String(cell);
      return /[",\r\n]/.test(value) ? `"${value.replace(/"/g, '""')}"` : value;
    };
    const lines = [headers.map(escapeCell).join(',')];
    data.forEach(row => {
      lines.push(headers.map(h => escapeCell(row[h])).join(','));
    });
    return lines.join('\n');
  }

  if (toursResult.source === 'google') {
    safeBackupWrite('catalogo_actividades_template.csv', dataToCsv(toursResult.headers, toursResult.data));
  }
  if (combosResult.source === 'google' && hasRealCombos && comboErrors.length === 0) {
    safeBackupWrite('catalogo_combos_template.csv', dataToCsv(combosResult.headers, combosResult.data));
  }

  // ----------------------------------------------------
  // 4. RESUMEN EN CONSOLA
  // ----------------------------------------------------
  console.log('\n----------------------------------------------------');
  console.log('Resumen de actividades procesadas por destino:');
  const summary = {};
  validatedTours.forEach(t => {
    summary[t.destinationId] = (summary[t.destinationId] || 0) + 1;
  });
  Object.entries(summary).forEach(([dest, count]) => {
    console.log(`  - ${dest.toUpperCase()}: ${count} actividades`);
  });
  console.log(`Total Actividades: ${validatedTours.length}`);
  console.log(`Total Combos: ${validatedCombos.length}`);
  console.log('====================================================\n');
}

main().catch(err => {
  console.error('\n✖ [Error fatal en sincronización]:', err.message);
  process.exit(1);
});
