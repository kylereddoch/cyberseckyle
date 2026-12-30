import fs from 'node:fs/promises';
import sharp from 'sharp';
import {sharpsToIco} from 'sharp-ico';
import {author} from '../../_data/meta.js';

const output = 'src/assets/images/favicon';
await fs.mkdir(output, {recursive: true});
const portrait = await fs.readFile('src' + author.avatar);
// Keep a square background on app icons. Browsers get a round portrait.
const svg = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 400 400" width="400" height="400">
  <clipPath id="circle"><circle cx="200" cy="200" r="200"/></clipPath>
  <image width="400" height="400" clip-path="url(#circle)" xlink:href="data:image/jpeg;base64,${portrait.toString('base64')}"/>
</svg>`;
await fs.writeFile(`${output}/favicon.svg`, svg);
const icon = sharp(Buffer.from(svg));
for (const size of [16, 32, 96]) {
  await icon.clone().resize(size).png().toFile(`${output}/favicon-${size}x${size}.png`);
}
await sharpsToIco([icon], `${output}/favicon.ico`, {sizes: [16, 32, 48]});
for (const size of [192, 512]) {
  for (const prefix of ['android-chrome', 'web-app-manifest']) {
    await sharp(portrait).resize(size).png({palette: true}).toFile(`${output}/${prefix}-${size}x${size}.png`);
  }
}
await sharp(portrait).resize(180).png({palette: true}).toFile(`${output}/apple-touch-icon.png`);
