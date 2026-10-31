const fs = require('fs');
const path = require('path');
const tours = require('../src/data/tours.generated.json');

function escapeCsvCell(val) {
  if (val === undefined || val === null) return '""';
  const str = String(val);
  if (str.includes(',') || str.includes('"') || str.includes('\n') || str.includes('\r')) {
    return '"' + str.replace(/"/g, '""') + '"';
  }
  return '"' + str + '"';
}

const headers = [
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

const rows = tours.map(t => {
  const featuresStr = (t.features || []).map(f => f.icon ? `${f.text}:${f.icon}` : (f.text || f)).join(' | ');
  const includedStr = (t.included || []).map(i => i.icon ? `${i.text}:${i.icon}` : (i.text || i)).join(' | ');
  const itineraryStr = (t.itinerary || []).map(it => `${it.time}:${it.activity}:${it.description}`).join(' | ');
  const reqStr = (t.requirements || []).map(r => r.icon ? `${r.text}:${r.icon}` : (r.text || r)).join(' | ');
  const galleryStr = (t.gallery || []).join(' | ');

  return [
    escapeCsvCell(t.id),
    escapeCsvCell(t.destinationId),
    escapeCsvCell(t.category),
    escapeCsvCell(t.name),
    escapeCsvCell(t.shortDescription),
    escapeCsvCell(t.priceCOP || t.price || ''),
    escapeCsvCell(t.priceForCouplesCOP || t.price2 || ''),
    escapeCsvCell(t.priceUSD !== undefined ? t.priceUSD : ''),
    escapeCsvCell((t.priceForCouplesUSD !== undefined && t.priceForCouplesUSD !== 0) ? t.priceForCouplesUSD : ''),
    escapeCsvCell(t.priceEUR !== undefined ? t.priceEUR : ''),
    escapeCsvCell((t.priceForCouplesEUR !== undefined && t.priceForCouplesEUR !== 0) ? t.priceForCouplesEUR : ''),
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

const csvContent = headers.map(h => `"${h}"`).join(',') + '\n' + rows.join('\n') + '\n';
const targetPath = path.resolve(__dirname, '../public/templates/catalogo_actividades_template.csv');

try {
  fs.writeFileSync(targetPath, csvContent, 'utf-8');
  console.log(`✔ Plantilla '${targetPath}' actualizada exitosamente con las 6 columnas de precios (${tours.length} actividades).`);
} catch (e) {
  if (e.code === 'EBUSY' || e.code === 'EPERM') {
    console.warn(`⚠ [Aviso] El archivo '${path.basename(targetPath)}' está bloqueado en otro programa. Ciérralo para actualizarlo.`);
  } else {
    throw e;
  }
}
