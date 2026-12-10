import sharp from 'sharp';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const inputDir = path.join(__dirname, 'fotos mariana - copia');
const outputDir = path.join(__dirname, 'public', 'collection');

if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

// Escoger algunas fotos de muestra (las primeras 6 para la colección Almighty God)
const selectedFiles = [
  '1-IMG_6432.jpg',
  '2-IMG_6431.jpg',
  '3-IMG_6417.jpg',
  '4-IMG_6410.jpg',
  '5-IMG_6409.jpg',
  '6-IMG_6407.jpg'
];

async function processImages() {
  for (let i = 0; i < selectedFiles.length; i++) {
    const file = selectedFiles[i];
    const inputPath = path.join(inputDir, file);
    const outputPath = path.join(outputDir, `almighty-god-${i+1}.jpg`);

    if (fs.existsSync(inputPath)) {
      console.log(`Procesando ${file}...`);
      await sharp(inputPath)
        .resize({ width: 800, height: 1000, fit: 'cover' }) // Recortar para tamaño de catálogo
        .modulate({
          brightness: 0.95, // Ligeramente más oscuro
          saturation: 0.9,  // Menos saturado para un look urbano/streetwear
          lightness: -2     // Reducir luminosidad
        })
        .clahe({ width: 200, height: 200, maxSlope: 2 }) // Mejorar contraste local (profesional)
        .jpeg({ quality: 85 })
        .toFile(outputPath);
      console.log(`Guardado en ${outputPath}`);
    } else {
      console.log(`Archivo no encontrado: ${file}`);
    }
  }
  console.log('Procesamiento completado.');
}

processImages();
