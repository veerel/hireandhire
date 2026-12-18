import sharp from 'sharp';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const src = join(__dirname, '../public/images/logo-mark.jpg');
const out = join(__dirname, '../public/favicon.png');

await sharp(src)
  .resize(512, 512, { fit: 'contain', background: { r: 255, g: 255, b: 255, alpha: 1 } })
  .png()
  .toFile(out);

console.log('✓ favicon.png created at public/favicon.png');
