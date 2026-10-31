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
  'price',
  'priceUSD',
  'price2',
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

  return [
    escapeCsvCell(t.id),
    escapeCsvCell(t.destinationId),
    escapeCsvCell(t.category),
    escapeCsvCell(t.name),
    escapeCsvCell(t.shortDescription),
    escapeCsvCell(t.price),
    escapeCsvCell(t.priceUSD || ''),
    escapeCsvCell(t.price2 || ''),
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
fs.writeFileSync(outputPath, csvContent, 'utf-8');
console.log(`Plantilla CSV generada exitosamente en: ${outputPath} (${tours.length} actividades exportadas)`);
