/**
 * Script de Sincronización del Catálogo de Actividades desde Google Sheets
 * 
 * Uso:
 *   yarn sync:catalog
 *   node scripts/sync-catalog.js [--sheet-id=<ID>] [--local-csv=<PATH>]
 */

const fs = require('fs');
const path = require('path');
const https = require('https');
const http = require('http');
const { URL } = require('url');
const { z } = require('zod');

// Cargar variables de entorno desde .env manualmente para no requerir dotenv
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

// Iconos válidos soportados por iconMap en TourDetail.jsx
const VALID_ICONS = new Set([
  'FileText', 'WineOff', 'Shield', 'Route', 'ClipboardList', 'Droplets',
  'Mountain', 'Gauge', 'Eye', 'Truck', 'Infinity', 'Flame', 'Target',
  'ShieldCheck', 'Shirt', 'Users', 'Trees', 'Waves', 'Utensils', 'Bike',
  'UserCheck', 'Camera', 'Zap', 'AlertTriangle', 'CheckCircle', 'Sandwich',
  'CreditCard', 'Baby', 'HardHat'
]);

// Mapeo contextual para palabras clave si no se especifica icono o no es válido
function resolveIcon(rawIcon, text, defaultFallback = 'Zap') {
  if (rawIcon && VALID_ICONS.has(rawIcon.trim())) {
    return rawIcon.trim();
  }

  const lower = (text || '').toLowerCase();
  if (lower.includes('almuerzo') || lower.includes('fiambre') || lower.includes('snack') || lower.includes('fruta')) return 'Sandwich';
  if (lower.includes('casco')) return 'HardHat';
  if (lower.includes('seguro') || lower.includes('póliza') || lower.includes('asistencia')) return 'ShieldCheck';
  if (lower.includes('guía') || lower.includes('instructor') || lower.includes('piloto')) return 'UserCheck';
  if (lower.includes('foto') || lower.includes('cámara') || lower.includes('video')) return 'Camera';
  if (lower.includes('cuatrimoto') || lower.includes('moto') || lower.includes('bici')) return 'Bike';
  if (lower.includes('buggy') || lower.includes('carro') || lower.includes('auto') || lower.includes('transporte')) return 'Truck';
  if (lower.includes('río') || lower.includes('charco') || lower.includes('agua') || lower.includes('cascada')) return 'Droplets';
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

// Parser de CSV estándar conforme a RFC 4180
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
    throw new Error('El archivo CSV no contiene suficientes filas (se requiere encabezado y al menos una fila de datos).');
  }

  const headers = rows[0].map(h => h.replace(/^["']|["']$/g, '').trim());
  const data = [];

  for (let r = 1; r < rows.length; r++) {
    const row = rows[r];
    const obj = {};
    headers.forEach((h, idx) => {
      let val = row[idx] !== undefined ? row[idx] : '';
      if (val.startsWith('"') && val.endsWith('"')) {
        val = val.slice(1, -1);
      }
      obj[h] = val;
    });
    data.push(obj);
  }

  return data;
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

// Esquema Zod de validación
const RawRowSchema = z.object({
  id: z.string().min(1, 'El ID es obligatorio'),
  destinationId: z.string().min(1, 'El destinationId es obligatorio'),
  category: z.string().min(1, 'La categoría es obligatoria'),
  name: z.string().min(1, 'El nombre de la actividad es obligatorio'),
  shortDescription: z.string().optional().default(''),
  priceCOP: z.string().optional(),
  price: z.string().optional(),
  priceForCouplesCOP: z.string().optional(),
  price2: z.string().optional(),
  priceUSD: z.string().optional().default('0'),
  priceEUR: z.string().optional().default(''),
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

// Función para descargar HTTP / HTTPS con soporte de redirecciones (301, 302, 307)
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

async function getCsvContent() {
  const args = process.argv.slice(2);
  const localCsvArg = args.find(a => a.startsWith('--local-csv='));
  const sheetIdArg = args.find(a => a.startsWith('--sheet-id='));

  if (localCsvArg) {
    const customPath = localCsvArg.split('=')[1];
    console.log(`[Sync] Leyendo CSV local especificado: ${customPath}`);
    return {
      content: fs.readFileSync(path.resolve(customPath), 'utf-8'),
      source: 'local-arg'
    };
  }

  const sheetId = sheetIdArg
    ? sheetIdArg.split('=')[1]
    : (process.env.REACT_APP_GOOGLE_SHEET_ID || process.env.GOOGLE_SHEET_ID);

  if (sheetId && sheetId.trim().length > 0) {
    const sheetUrl = `https://docs.google.com/spreadsheets/d/${sheetId.trim()}/gviz/tq?tqx=out:csv&sheet=Tours`;
    console.log(`[Sync] Conectando con Google Sheets (ID: ${sheetId.trim()})...`);
    try {
      const csv = await fetchWithRedirects(sheetUrl);
      console.log(`[Sync] Datos descargados exitosamente desde Google Sheets.`);
      return {
        content: csv,
        source: 'google'
      };
    } catch (err) {
      console.warn(`[Sync][AVISO] No se pudo descargar desde Google Sheets: ${err.message}`);
      console.warn(`[Sync][AVISO] Utilizando plantilla local de respaldo para proteger la compilación...`);
    }
  }

  const templatePath = path.resolve(__dirname, '../public/templates/catalogo_actividades_template.csv');
  if (fs.existsSync(templatePath)) {
    console.log(`[Sync] Leyendo plantilla local: ${templatePath}`);
    return {
      content: fs.readFileSync(templatePath, 'utf-8'),
      source: 'template'
    };
  }

  throw new Error(`No se encontró fuente de datos ni plantilla en: ${templatePath}`);
}

async function main() {
  console.log('====================================================');
  console.log('   SINCRONIZADOR DE CATÁLOGO (GOOGLE SHEETS / CSV)  ');
  console.log('====================================================');

  const { content: csvContent, source } = await getCsvContent();
  const rawRows = parseCsv(csvContent);
  console.log(`[Sync] ${rawRows.length} filas leídas del documento.`);

  const validatedTours = [];
  const errors = [];

  rawRows.forEach((row, index) => {
    const rowNumber = index + 2; // +2 por encabezado y base 1
    const parseResult = RawRowSchema.safeParse(row);

    if (!parseResult.success) {
      errors.push(`Fila ${rowNumber} [${row.name || 'Sin nombre'}]: ${parseResult.error.issues.map(i => i.message).join(', ')}`);
      return;
    }

    const data = parseResult.data;
    const numericId = parseInt(data.id, 10);
    if (isNaN(numericId)) {
      errors.push(`Fila ${rowNumber}: El ID "${data.id}" debe ser un número entero válido.`);
      return;
    }

    const basePrice = (data.priceCOP || data.price || '').trim();
    if (!basePrice) {
      errors.push(`Fila ${rowNumber} [${row.name || 'Sin nombre'}]: El precio base (priceCOP) es obligatorio.`);
      return;
    }

    const couplesPrice = (data.priceForCouplesCOP || data.price2 || '').trim();
    const numericUsd = parseFloat(data.priceUSD) || 0;
    const numericEur = data.priceEUR ? parseFloat(data.priceEUR) : undefined;

    const tour = {
      id: numericId,
      destinationId: data.destinationId.trim().toLowerCase(),
      category: data.category.trim().toLowerCase(),
      name: data.name.trim(),
      shortDescription: data.shortDescription.trim(),
      priceCOP: basePrice,
      priceForCouplesCOP: couplesPrice || undefined,
      priceUSD: numericUsd,
      priceEUR: (numericEur !== undefined && !isNaN(numericEur)) ? numericEur : undefined,
      // Alias de retrocompatibilidad para componentes UI existentes
      price: basePrice,
      price2: couplesPrice || undefined,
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

  if (errors.length > 0) {
    console.error(`\n[Sync][ERROR] Se encontraron ${errors.length} errores de validación:`);
    errors.forEach(e => console.error(`  - ${e}`));
    throw new Error('La sincronización se detuvo para evitar corrupción de datos.');
  }

  // Escritura atómica a src/data/tours.generated.json y src/data/tours.generated.js
  const outputDir = path.resolve(__dirname, '../src/data');
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  const jsonOutputPath = path.join(outputDir, 'tours.generated.json');
  const jsonTempPath = path.join(outputDir, 'tours.generated.json.tmp');
  fs.writeFileSync(jsonTempPath, JSON.stringify(validatedTours, null, 2), 'utf-8');
  fs.renameSync(jsonTempPath, jsonOutputPath);

  const jsOutputPath = path.join(outputDir, 'tours.generated.js');
  const jsTempPath = path.join(outputDir, 'tours.generated.js.tmp');
  const jsContent = `// Archivo generado automáticamente por scripts/sync-catalog.js\n// NO MODIFICAR DIRECTAMENTE. Edita la hoja de Google Sheets y ejecuta 'yarn sync:catalog'.\n\nconst generatedTours = ${JSON.stringify(validatedTours, null, 2)};\n\nexport default generatedTours;\n`;
  fs.writeFileSync(jsTempPath, jsContent, 'utf-8');
  fs.renameSync(jsTempPath, jsOutputPath);

  // Resumen por destino
  const summary = {};
  validatedTours.forEach(t => {
    summary[t.destinationId] = (summary[t.destinationId] || 0) + 1;
  });

  console.log(`\n✔ Catálogo sincronizado exitosamente en:`);
  console.log(`  - ${jsonOutputPath}`);
  console.log(`  - ${jsOutputPath}`);

  // Si los datos se descargaron exitosamente de Google Sheets, actualizar la plantilla local de respaldo
  if (source === 'google') {
    const templatePath = path.resolve(__dirname, '../public/templates/catalogo_actividades_template.csv');
    try {
      fs.writeFileSync(templatePath, csvContent, 'utf-8');
      console.log(`  - ${templatePath} (plantilla de respaldo sincronizada con Google Sheets)`);
    } catch (e) {
      if (e.code === 'EBUSY' || e.code === 'EPERM') {
        console.warn(`\n⚠ [Aviso] No se pudo actualizar '${path.basename(templatePath)}' porque está abierto en otra aplicación (Excel / ONLYOFFICE). Cierra el archivo si deseas actualizar la copia local.`);
      } else {
        throw e;
      }
    }
  }
  console.log('----------------------------------------------------');
  console.log('Resumen de actividades procesadas:');
  Object.entries(summary).forEach(([dest, count]) => {
    console.log(`  - ${dest.toUpperCase()}: ${count} actividades`);
  });
  console.log(`Total: ${validatedTours.length} actividades.`);
  console.log('====================================================\n');
}

main().catch(err => {
  console.error('\n✖ [Error fatal en sincronización]:', err.message);
  process.exit(1);
});
