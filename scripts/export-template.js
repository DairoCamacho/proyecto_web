const fs = require('fs');
const path = require('path');
const { tours, specialServices } = require('../src/data/mock.js');

function escapeCsvCell(val) {
  if (val === undefined || val === null) return '""';
  const str = String(val);
  if (str.includes(',') || str.includes('"') || str.includes('\n') || str.includes('\r')) {
    return '"' + str.replace(/"/g, '""') + '"';
  }
  return '"' + str + '"';
}

const EXCHANGE_RATE_COP_TO_USD = 3184;
const EXCHANGE_RATE_COP_TO_EUR = 3576;

// ==========================================
// 1. PLANTILLA DE ACTIVIDADES (TOURS)
// ==========================================
const toursHeaders = [
  'id',
  'destinationId',
  'category',
  'name',
  'shortDescription',
  'priceCOP',
  'priceForCouplesCOP',
  'priceUSD',
  'priceForCouplesUSD',
  'priceEUR',
  'priceForCouplesEUR',
  'individual',
  'pareja',
  'capacidad',
  'duration',
  'difficulty',
  'image',
  'features',
  'fullDescription',
  'included',
  'itinerary',
  'requirements',
  'gallery'
];

const toursRows = tours.map(t => {
  const featuresStr = (t.features || []).map(f => f.icon ? `${f.text}:${f.icon}` : f.text).join(' | ');
  const includedStr = (t.included || []).map(i => i.icon ? `${i.text}:${i.icon}` : i.text).join(' | ');
  const itineraryStr = (t.itinerary || []).map(it => `${it.time}:${it.activity}:${it.description}`).join(' | ');
  const reqStr = (t.requirements || []).map(r => r.icon ? `${r.text}:${r.icon}` : r.text).join(' | ');
  const galleryStr = (t.gallery || []).join(' | ');

  const rawCop = t.priceCOP || t.price || '';
  const cleanCop = parseInt(String(rawCop).replace(/[^0-9]/g, ''), 10) || 0;
  const rawCouplesCop = t.priceForCouplesCOP || t.price2 || '';
  const cleanCouplesCop = parseInt(String(rawCouplesCop).replace(/[^0-9]/g, ''), 10) || 0;

  const usdVal = t.priceUSD !== undefined ? t.priceUSD : (cleanCop ? Math.round(cleanCop / EXCHANGE_RATE_COP_TO_USD) : '');
  const eurVal = t.priceEUR !== undefined ? t.priceEUR : (cleanCop ? Math.round(cleanCop / EXCHANGE_RATE_COP_TO_EUR) : '');

  const couplesUsdVal = t.priceForCouplesUSD !== undefined ? t.priceForCouplesUSD : (cleanCouplesCop ? Math.round(cleanCouplesCop / EXCHANGE_RATE_COP_TO_USD) : '');
  const couplesEurVal = t.priceForCouplesEUR !== undefined ? t.priceForCouplesEUR : (cleanCouplesCop ? Math.round(cleanCouplesCop / EXCHANGE_RATE_COP_TO_EUR) : '');

  return [
    escapeCsvCell(t.id),
    escapeCsvCell(t.destinationId),
    escapeCsvCell(t.category),
    escapeCsvCell(t.name),
    escapeCsvCell(t.shortDescription),
    escapeCsvCell(rawCop),
    escapeCsvCell(rawCouplesCop),
    escapeCsvCell(usdVal),
    escapeCsvCell(couplesUsdVal),
    escapeCsvCell(eurVal),
    escapeCsvCell(couplesEurVal),
    escapeCsvCell(t.individual || ''),
    escapeCsvCell(t.pareja || ''),
    escapeCsvCell(t.capacidad || ''),
    escapeCsvCell(t.duration || ''),
    escapeCsvCell(t.difficulty || ''),
    escapeCsvCell(t.image || ''),
    escapeCsvCell(featuresStr),
    escapeCsvCell(t.fullDescription || ''),
    escapeCsvCell(includedStr),
    escapeCsvCell(itineraryStr),
    escapeCsvCell(reqStr),
    escapeCsvCell(galleryStr)
  ].join(',');
});

const toursCsv = toursHeaders.map(h => `"${h}"`).join(',') + '\n' + toursRows.join('\n');

// ==========================================
// 2. PLANTILLA DE COMBOS (SPECIAL SERVICES)
// ==========================================
const combosHeaders = [
  'id',
  'destinationId',
  'category',
  'name',
  'name2',
  'shortDescription',
  'priceCOP',
  'priceForCouplesCOP',
  'priceUSD',
  'priceForCouplesUSD',
  'priceEUR',
  'priceForCouplesEUR',
  'individualPrice',
  'individual',
  'pareja',
  'capacidad',
  'duration',
  'difficulty',
  'image',
  'fullDescription',
  'toursPermitidos',
  'servicePermitidos',
  'features',
  'included',
  'itinerary',
  'requirements',
  'gallery'
];

const combosRows = specialServices.map(s => {
  const featuresStr = (s.features || []).map(f => f.icon ? `${f.text}:${f.icon}` : f.text).join(' | ');
  const includedStr = (s.included || []).map(i => i.icon ? `${i.text}:${i.icon}` : i.text).join(' | ');
  const itineraryStr = (s.itinerary || []).map(it => `${it.time}:${it.activity}:${it.description}`).join(' | ');
  const reqStr = (s.requirements || []).map(r => r.icon ? `${r.text}:${r.icon}` : r.text).join(' | ');
  const galleryStr = (s.gallery || []).join(' | ');
  const toursPermitidosStr = (s.toursPermitidos || []).join(' | ');
  const servicePermitidosStr = (s.servicePermitidos || []).join(' | ');

  const rawCop = s.priceCOP || s.price || '';
  const cleanCop = parseInt(String(rawCop).replace(/[^0-9]/g, ''), 10) || 0;
  const rawCouplesCop = s.priceForCouplesCOP || s.price2 || '';
  const cleanCouplesCop = parseInt(String(rawCouplesCop).replace(/[^0-9]/g, ''), 10) || 0;

  const usdVal = s.priceUSD !== undefined ? s.priceUSD : (cleanCop ? Math.round(cleanCop / EXCHANGE_RATE_COP_TO_USD) : '');
  const eurVal = s.priceEUR !== undefined ? s.priceEUR : (cleanCop ? Math.round(cleanCop / EXCHANGE_RATE_COP_TO_EUR) : '');

  const couplesUsdVal = s.priceForCouplesUSD !== undefined ? s.priceForCouplesUSD : (cleanCouplesCop ? Math.round(cleanCouplesCop / EXCHANGE_RATE_COP_TO_USD) : '');
  const couplesEurVal = s.priceForCouplesEUR !== undefined ? s.priceForCouplesEUR : (cleanCouplesCop ? Math.round(cleanCouplesCop / EXCHANGE_RATE_COP_TO_EUR) : '');

  return [
    escapeCsvCell(s.id),
    escapeCsvCell(s.destinationId),
    escapeCsvCell(s.category),
    escapeCsvCell(s.name),
    escapeCsvCell(s.name2 || ''),
    escapeCsvCell(s.shortDescription),
    escapeCsvCell(rawCop),
    escapeCsvCell(rawCouplesCop),
    escapeCsvCell(usdVal),
    escapeCsvCell(couplesUsdVal),
    escapeCsvCell(eurVal),
    escapeCsvCell(couplesEurVal),
    escapeCsvCell(s.individualPrice || rawCop),
    escapeCsvCell(s.individual || ''),
    escapeCsvCell(s.pareja || ''),
    escapeCsvCell(s.capacidad || ''),
    escapeCsvCell(s.duration || ''),
    escapeCsvCell(s.difficulty || ''),
    escapeCsvCell(s.image || ''),
    escapeCsvCell(s.fullDescription || ''),
    escapeCsvCell(toursPermitidosStr),
    escapeCsvCell(servicePermitidosStr),
    escapeCsvCell(featuresStr),
    escapeCsvCell(includedStr),
    escapeCsvCell(itineraryStr),
    escapeCsvCell(reqStr),
    escapeCsvCell(galleryStr)
  ].join(',');
});

const combosCsv = combosHeaders.map(h => `"${h}"`).join(',') + '\n' + combosRows.join('\n');

const templateDir = path.resolve(__dirname, '../public/templates');
if (!fs.existsSync(templateDir)) {
  fs.mkdirSync(templateDir, { recursive: true });
}

function safeWrite(filePath, content, label) {
  try {
    fs.writeFileSync(filePath, content, 'utf-8');
    console.log(`✔ Plantilla CSV de ${label} guardada exitosamente en: ${filePath}`);
  } catch (e) {
    if (e.code === 'EBUSY' || e.code === 'EPERM') {
      console.warn(`⚠ [Aviso] El archivo '${path.basename(filePath)}' está abierto en otra aplicación. Ciérralo para actualizarlo.`);
    } else {
      throw e;
    }
  }
}

safeWrite(path.join(templateDir, 'catalogo_actividades_template.csv'), toursCsv, 'Actividades (Tours)');
safeWrite(path.join(templateDir, 'catalogo_combos_template.csv'), combosCsv, 'Combos (Special Services)');
