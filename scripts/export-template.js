const fs = require('fs');
const path = require('path');
const { tours } = require('../src/data/mock.js');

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
  'priceEUR',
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
  const featuresStr = (t.features || []).map(f => f.icon ? `${f.text}:${f.icon}` : f.text).join(' | ');
  const includedStr = (t.included || []).map(i => i.icon ? `${i.text}:${i.icon}` : i.text).join(' | ');
  const itineraryStr = (t.itinerary || []).map(it => `${it.time}:${it.activity}:${it.description}`).join(' | ');
  const reqStr = (t.requirements || []).map(r => r.icon ? `${r.text}:${r.icon}` : r.text).join(' | ');
  const galleryStr = (t.gallery || []).join(' | ');

  const rawCop = t.priceCOP || t.price || '';
  const cleanCop = parseInt(String(rawCop).replace(/[^0-9]/g, ''), 10) || 0;
  const eurVal = t.priceEUR !== undefined ? t.priceEUR : (cleanCop ? Math.round(cleanCop / 3576) : '');

  return [
    escapeCsvCell(t.id),
    escapeCsvCell(t.destinationId),
    escapeCsvCell(t.category),
    escapeCsvCell(t.name),
    escapeCsvCell(t.shortDescription),
    escapeCsvCell(rawCop),
    escapeCsvCell(t.priceForCouplesCOP || t.price2 || ''),
    escapeCsvCell(t.priceUSD !== undefined ? t.priceUSD : ''),
    escapeCsvCell(eurVal),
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

const csvContent = headers.map(h => `"${h}"`).join(',') + '\n' + rows.join('\n');

const templateDir = path.resolve(__dirname, '../public/templates');
if (!fs.existsSync(templateDir)) {
  fs.mkdirSync(templateDir, { recursive: true });
}

const outputPath = path.join(templateDir, 'catalogo_actividades_template.csv');
const updatedCopyPath = path.join(templateDir, 'catalogo_actividades_template_updated.csv');

// Guardar siempre una copia limpia actualizada
fs.writeFileSync(updatedCopyPath, csvContent, 'utf-8');

try {
  fs.writeFileSync(outputPath, csvContent, 'utf-8');
  console.log(`Plantilla CSV generada exitosamente en: ${outputPath} (${tours.length} actividades exportadas)`);
} catch (e) {
  if (e.code === 'EBUSY' || e.code === 'EPERM') {
    console.warn(`\n⚠ [Aviso] El archivo '${path.basename(outputPath)}' está abierto en otra aplicación (ej. Excel / ONLYOFFICE).`);
    console.warn(`  Se guardó la versión con el nuevo orden en '${path.basename(updatedCopyPath)}'. Cierra el editor para actualizar el archivo principal.`);
  } else {
    throw e;
  }
}
