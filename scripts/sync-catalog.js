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
const { URL } = require('url');
const { z } = require('zod');

// Tasas de cambio oficiales para fallback de precios
const EXCHANGE_RATE_COP_TO_USD = 3184;
const EXCHANGE_RATE_COP_TO_EUR = 3576;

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

  // Localizar la fila de encabezados (que contenga "id" y "destinationId" o "name")
  let headerIndex = rows.findIndex(r => {
    const cleaned = r.map(c => c.replace(/^["']|["']$/g, '').trim().toLowerCase());
    return cleaned.includes('id') && (cleaned.includes('destinationid') || cleaned.includes('name'));
  });

  if (headerIndex === -1) {
    // Si no se detecta explícitamente, asumir la fila 0
    headerIndex = 0;
  }

  const headers = rows[headerIndex].map(h => h.replace(/^["']|["']$/g, '').trim());
  const data = [];

  for (let r = headerIndex + 1; r < rows.length; r++) {
    const row = rows[r];
    // Ignorar filas totalmente vacías
    if (!row.some(cell => cell.length > 0)) continue;

    const obj = {};
    headers.forEach((h, idx) => {
      if (!h) return;
      let val = row[idx] !== undefined ? row[idx] : '';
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

// Descargar o leer CSV para una hoja dada ('Tours' o 'Combos')
async function getSheetContent(sheetName, templateFilename) {
  const sheetId = process.env.REACT_APP_GOOGLE_SHEET_ID || process.env.GOOGLE_SHEET_ID;

  if (sheetId && sheetId.trim().length > 0) {
    const sheetUrl = `https://docs.google.com/spreadsheets/d/${sheetId.trim()}/gviz/tq?tqx=out:csv&sheet=${sheetName}`;
    try {
      const csv = await fetchWithRedirects(sheetUrl);
      return {
        content: csv,
        source: 'google'
      };
    } catch (err) {
      console.warn(`[Sync][AVISO] No se pudo descargar la pestaña '${sheetName}' desde Google Sheets: ${err.message}`);
    }
  }

  const templatePath = path.resolve(__dirname, `../public/templates/${templateFilename}`);
  if (fs.existsSync(templatePath)) {
    return {
      content: fs.readFileSync(templatePath, 'utf-8'),
      source: 'template'
    };
  }

  throw new Error(`No se encontró fuente de datos remota ni plantilla en: ${templatePath}`);
}

// Normalizar y formatear precios en COP (pesos colombianos) con soporte para formato abreviado o completo
function formatCop(value) {
  if (!value) return '';
  const trimmed = value.trim();
  // Quitar puntos, comas, comillas simples y espacios para ver si queda solo un número
  const digitsOnly = trimmed.replace(/[.,'\s]/g, '');
  if (/^\d+$/.test(digitsOnly)) {
    let num = parseInt(digitsOnly, 10) || 0;
    if (num === 0) return trimmed;
    // Si el número es menor a 10000 (ej: 185, 1190, 1346), probablemente esté expresado en miles.
    // Lo multiplicamos por 1000 para obtener el valor real (ej: 185000, 1190000, 1346000)
    if (num < 10000) {
      num = num * 1000;
    }
    // Formatear con puntos como separadores de miles
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  }
  return trimmed;
}

// Procesar precios con soporte para 6 columnas y fallback automático
function computePrices(baseCopRaw, couplesCopRaw, usdRaw, couplesUsdRaw, eurRaw, couplesEurRaw) {
  const baseCop = formatCop(baseCopRaw);
  const couplesCop = formatCop(couplesCopRaw);
  const cleanBase = parseInt(baseCop.replace(/[^0-9]/g, ''), 10) || 0;
  const cleanCouples = parseInt(couplesCop.replace(/[^0-9]/g, ''), 10) || 0;

  // Precios Individuales USD / EUR
  let finalUsd = undefined;
  if (usdRaw && usdRaw.trim() !== '') {
    const parsed = parseFloat(usdRaw);
    if (!isNaN(parsed)) finalUsd = parsed;
  }
  if (finalUsd === undefined && cleanBase > 0) {
    finalUsd = Math.round(cleanBase / EXCHANGE_RATE_COP_TO_USD);
  }

  let finalEur = undefined;
  if (eurRaw && eurRaw.trim() !== '') {
    const parsed = parseFloat(eurRaw);
    if (!isNaN(parsed)) finalEur = parsed;
  }
  if (finalEur === undefined && cleanBase > 0) {
    finalEur = Math.round(cleanBase / EXCHANGE_RATE_COP_TO_EUR);
  }

  // Precios Pareja USD / EUR
  let finalCouplesUsd = undefined;
  if (couplesUsdRaw && couplesUsdRaw.trim() !== '') {
    const parsed = parseFloat(couplesUsdRaw);
    if (!isNaN(parsed)) finalCouplesUsd = parsed;
  }
  if (finalCouplesUsd === undefined && cleanCouples >= 1000) {
    finalCouplesUsd = Math.round(cleanCouples / EXCHANGE_RATE_COP_TO_USD);
  }

  let finalCouplesEur = undefined;
  if (couplesEurRaw && couplesEurRaw.trim() !== '') {
    const parsed = parseFloat(couplesEurRaw);
    if (!isNaN(parsed)) finalCouplesEur = parsed;
  }
  if (finalCouplesEur === undefined && cleanCouples >= 1000) {
    finalCouplesEur = Math.round(cleanCouples / EXCHANGE_RATE_COP_TO_EUR);
  }

  return {
    priceCOP: baseCop,
    priceForCouplesCOP: couplesCop || undefined,
    priceUSD: finalUsd !== undefined ? finalUsd : 0,
    priceForCouplesUSD: finalCouplesUsd,
    priceEUR: finalEur,
    priceForCouplesEUR: finalCouplesEur,
    // Alias de retrocompatibilidad
    price: baseCop,
    price2: couplesCop || undefined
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
  const { data: rawTours } = parseCsv(toursResult.content);
  console.log(`[Sync] ${rawTours.length} filas leídas para Tours (fuente: ${toursResult.source}).`);

  // Cargar la plantilla local como base de datos de respaldo campo por campo (fallback por si gviz/Google Sheets limpia celdas de texto en columnas numéricas)
  const templatePath = path.resolve(__dirname, '../public/templates/catalogo_actividades_template.csv');
  let templateToursMap = new Map();
  if (fs.existsSync(templatePath)) {
    try {
      const templateContent = fs.readFileSync(templatePath, 'utf-8');
      const { data: parsedTemplateTours } = parseCsv(templateContent);
      parsedTemplateTours.forEach(row => {
        if (row.id) templateToursMap.set(row.id.trim(), row);
      });
    } catch (e) {
      console.warn(`[Sync][AVISO] No se pudo precargar la plantilla local de Tours para fallback: ${e.message}`);
    }
  }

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

    // Rellenar campos vacíos desde la plantilla local si la descarga de Google Sheets omitió texto (por discrepancia de tipo detectada por gviz)
    const templateRow = templateToursMap.get(data.id.trim());
    if (toursResult.source === 'google' && templateRow) {
      Object.keys(data).forEach(key => {
        if ((data[key] === undefined || data[key] === '') && templateRow[key]) {
          data[key] = templateRow[key];
        }
      });
    }

    // Fallback específico para Buggy Extremo si Google Sheets limpia "4 Puestos" por inferencia de tipos
    if (data.id.trim() === '5' && (!data.priceForCouplesCOP || data.priceForCouplesCOP.trim() === '')) {
      data.priceForCouplesCOP = '4 Puestos';
      data.price2 = '4 Puestos';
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
      content: fs.readFileSync(fallbackPath, 'utf-8'),
      source: 'template'
    };
  }

  const { data: rawCombos } = parseCsv(combosResult.content);
  console.log(`[Sync] ${rawCombos.length} filas leídas para Combos (fuente: ${combosResult.source}).`);

  // Cargar la plantilla local de Combos como base de datos de respaldo campo por campo (fallback)
  const combosTemplatePath = path.resolve(__dirname, '../public/templates/catalogo_combos_template.csv');
  let templateCombosMap = new Map();
  if (fs.existsSync(combosTemplatePath)) {
    try {
      const templateContent = fs.readFileSync(combosTemplatePath, 'utf-8');
      const { data: parsedTemplateCombos } = parseCsv(templateContent);
      parsedTemplateCombos.forEach(row => {
        if (row.id) templateCombosMap.set(row.id.trim(), row);
      });
    } catch (e) {
      console.warn(`[Sync][AVISO] No se pudo precargar la plantilla local de Combos para fallback: ${e.message}`);
    }
  }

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

    // Rellenar campos vacíos desde la plantilla local si la descarga de Google Sheets omitió texto
    const templateRow = templateCombosMap.get(data.id.trim());
    if (combosResult.source === 'google' && templateRow) {
      Object.keys(data).forEach(key => {
        if ((data[key] === undefined || data[key] === '') && templateRow[key]) {
          data[key] = templateRow[key];
        }
      });
    }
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

  if (toursResult.source === 'google') {
    safeBackupWrite('catalogo_actividades_template.csv', toursResult.content);
  }
  if (combosResult.source === 'google' && hasRealCombos && comboErrors.length === 0) {
    safeBackupWrite('catalogo_combos_template.csv', combosResult.content);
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
