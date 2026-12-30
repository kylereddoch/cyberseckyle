import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
import {author, siteName, ogDesigns} from '../../_data/meta.js';
import {getPublishedDate} from '../filters/dates.js';
import {body, bold, display, serif, italic, escapeXml, label, headline} from './typography.js';

const domain = new URL(author.website).hostname.replace(/^www\./, '');
const tagline = 'cybersecurity · it · msp';
const isWeekly = data => data.tags?.includes('security-signal-weekly') || /^Security Signal Weekly:/i.test(data.title);

export function designFor(data) {
  if (ogDesigns.includes(data.ogStyle)) return data.ogStyle;
  const tags = new Set([data.tags || []].flat().map(tag => tag.toLowerCase()));
  const tagged = (...names) => names.some(name => tags.has(name));
  if (isWeekly(data)) return 'after-hours';
  if (['note', 'journal'].includes(data.layout) || tagged('weeklynotes', 'journal', 'now')) return 'journal';
  if (tagged('security', 'cybersecurity', 'infosec', 'privacy', 'appsec')) return 'after-hours';
  if (tagged('mac', 'macos', 'swift', 'swiftui', 'eleventy', '11ty', 'development', 'webdev',
    'web-development', 'software-development', 'coding', 'programming', 'indie-dev', 'indiedev', 'xcode')
    || /\b(?:mac|macos|macbook|imac|eleventy|swiftui|xcode)\b/i.test(data.title)) return 'classic-mac';
  return tagged('personal', 'life') ? 'journal' : 'after-hours';
}

function image(content, type, x, y, width, height) {
  return `<image x="${x}" y="${y}" width="${width}" height="${height}" preserveAspectRatio="none" xlink:href="data:image/${type};base64,${content.toString('base64')}"/>`;
}

async function portrait(cx, cy, radius, ring) {
  const photo = await fs.readFile('src' + author.avatar);
  const circle = `<circle cx="${cx}" cy="${cy}" r="${radius}"/>`;
  return `<clipPath id="face">${circle}</clipPath>
    <circle cx="${cx}" cy="${cy}" r="${radius + 7}" stroke="${ring}" stroke-width="3" fill="none"/>
    <g clip-path="url(#face)">${image(photo, 'jpeg', cx-radius, cy-radius, radius*2, radius*2)}</g>`;
}

async function featured(data) {
  const file = data.featuredImage || data.featured_image;
  if (typeof file !== 'string' || !file.startsWith('/assets/images/')) return '';
  const source = path.resolve('src' + file);
  if (!source.startsWith(path.resolve('src/assets/images') + path.sep)) return '';
  try {
    const photo = await sharp(source).rotate().resize(640, 630).jpeg({quality: 91}).toBuffer();
    return image(photo, 'jpeg', 560, 0, 640, 630) +
      `<linearGradient id="fade"><stop offset=".08" stop-color="#141123"/><stop offset=".21" stop-color="#141123" stop-opacity=".84"/><stop offset=".46" stop-color="#141123" stop-opacity="0"/></linearGradient>
       <rect x="559" width="641" height="630" fill="url(#fade)"/>`;
  } catch (error) {
    console.warn(`[og] Full-width headline for ${file}: ${error.message}`);
    return '';
  }
}

async function skyline() {
  const sky = await sharp('src/assets/starter/after-hours.png')
    .resize({height: 410, kernel: 'nearest'}).png().toBuffer();
  return `<rect width="1200" height="630" fill="#141722"/>
    ${image(sky, 'png', -430, 220, 1794, 410)}
    <linearGradient id="sky" x2="0" y2="1">
      <stop stop-color="#141722"/><stop offset=".32" stop-color="#141722" stop-opacity="0"/>
      <stop offset=".73" stop-color="#141722" stop-opacity="0"/><stop offset="1" stop-color="#141722"/>
    </linearGradient>
    <rect y="219" width="1200" height="412" fill="url(#sky)"/>
    <linearGradient id="haze"><stop stop-color="#141722"/><stop offset=".27" stop-color="#141722" stop-opacity=".82"/><stop offset=".72" stop-color="#141722" stop-opacity="0"/></linearGradient>
    <rect width="1200" height="630" fill="url(#haze)"/>
    ${await portrait(937, 207, 151, '#ffc081')}
    ${label(author.name, display, 100, 68, 198, '#f7f3e6', 'left', 650)}
    ${label(siteName, display, 60, 69, 277, '#ffc081')}
    ${label(tagline, body, 45, 70, 370, '#f7f3e6')}
    ${label(domain, bold, 36, 69, 587, '#fffaff')}`;
}

function signal() {
  const bars = [4,8,6,15,9,24,12,18,7,10,4].map((h, i) =>
    `<rect x="${760 + i*35}" y="${311-h*6}" width="21" height="${h*12}" rx="10" fill="url(#pulse)"/>`);
  return `<linearGradient id="pulse" x2="0" y2="1"><stop stop-color="#a7ddff"/><stop offset="1" stop-color="#d3b4ff"/></linearGradient>
    <circle cx="946" cy="311" r="224" stroke="#7561a8" fill="#20183b"/>
    <circle cx="946" cy="311" r="245" stroke="#54487f" fill="none"/>
    <g transform="rotate(23 946 311)">${bars.join('')}</g>`;
}

async function afterHours(data, date) {
  if (!data) return skyline();
  const weekly = isWeekly(data);
  let art = '';
  if (weekly) art = signal();
  else if (data.title.length <= 90 && data.ogArtwork !== false) art = await featured(data);
  return `<rect width="1200" height="630" fill="#141123"/>
    ${art}
    <linearGradient id="shade" x2="0" y2="1"><stop stop-color="#100e20" stop-opacity="0"/><stop offset=".55" stop-color="#100e20" stop-opacity=".85"/><stop offset="1" stop-color="#100e20"/></linearGradient>
    <rect y="465" width="1200" height="165" fill="url(#shade)"/>
    ${await portrait(101, 88, 40, '#cdb7ff')}
    ${label(siteName, display, 43, 167, 102, '#fffaff')}
    ${headline(data, {font: display, ink: '#fffaff', accent: '#d3b4ff', x: 63, y: 157,
      width: art ? 630 : 1074, height: 347, maxSize: art ? 78 : 95})}
    ${label(domain, bold, 36, 65, 581, '#eee5ff')}
    ${label(date, bold, 33, 1137, 581, '#eee5ff', 'right')}`;
}

async function journal(data, date) {
  const ink = '#271e19', rust = '#9c3a20';
  const main = data ? `
    ${await portrait(110, 85, 44, rust)}
    ${label(siteName, italic, 49, 182, 100, ink)}
    ${label(date, bold, 34, 1132, 99, rust, 'right')}
    <path d="M68 151H1132" stroke="${ink}" stroke-width="3"/>
    ${headline(data, {font: serif, accentFont: italic, ink, accent: rust, x: 67, y: 172,
      width: 1060, height: 337, maxSize: 96})}` : `
    ${await portrait(262, 273, 188, rust)}
    ${label(author.name, serif, 96, 504, 226, ink, 'left', 630)}
    ${label(siteName, italic, 65, 508, 308, rust)}
    ${label(tagline, body, 47, 510, 392, ink)}`;
  return `<rect width="1200" height="630" fill="#fbf3e4"/>${main}
    ${label(domain, italic, 39, 68, 579, ink)}
    <path d="M390 566H1132" stroke="${rust}" stroke-width="3"/>`;
}

async function classic(data, date) {
  const ink = '#17151b', paper = '#fbfaf6';
  const main = data ? `
    ${headline(data, {font: bold, ink, accent: '#504082', x: 94, y: 147, width: 1006, height: 325, maxSize: 94})}
    <path d="M44 495H1148" stroke="${ink}" stroke-width="4"/>
    ${label(domain, bold, 36, 94, 549, ink)}
    ${label(date, bold, 35, 1099, 549, ink, 'right')}` : `
    <rect x="112" y="215" width="268" height="268" fill="${ink}"/>
    <rect x="104" y="207" width="264" height="264" fill="${paper}" stroke="${ink}" stroke-width="5"/>
    ${image(await fs.readFile('src' + author.avatar), 'jpeg', 115, 218, 242, 242)}
    ${label(author.name, display, 96, 428, 293, ink, 'left', 660)}
    ${label(siteName, bold, 62, 432, 374, ink)}
    ${label(tagline, body, 45, 432, 450, ink)}`;
  return `<pattern id="desktop" width="10" height="10" patternUnits="userSpaceOnUse">
    <rect width="10" height="10" fill="#d3c9f2"/><path d="M0 0h5v5H0zM5 5h5v5H5z" fill="#524d72"/></pattern>
    <rect width="1200" height="630" fill="url(#desktop)"/>
    <rect x="54" y="54" width="1109" height="540" fill="${ink}"/>
    <rect x="44" y="44" width="1104" height="535" fill="${paper}" stroke="${ink}" stroke-width="6"/>
    <path d="M44 127H1148" stroke="${ink}" stroke-width="5"/>
    <path d="${Array.from({length:6}, (_,i)=>'M60 '+(60+10*i)+'H1132').join('')}" stroke="${ink}" stroke-width="4"/>
    <rect x="74" y="56" width="58" height="57" fill="${paper}"/>
    <rect x="82" y="64" width="42" height="42" fill="${paper}" stroke="${ink}" stroke-width="4"/>
    <rect x="387" y="51" width="418" height="67" fill="${paper}"/>
    ${label(data ? siteName : domain, bold, 48, 596, 101, ink, 'center', 386)}${main}`;
}

const renderers = {'after-hours': afterHours, journal, 'classic-mac': classic};
async function render(design, data, date) {
  const title = data ? [data.title, date, siteName, domain] : [author.name, siteName, tagline, domain];
  return `<svg width="1200" height="630" viewBox="0 0 1200 630" data-design="${design}" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>${escapeXml(title.join(' — '))}</title>
    ${await renderers[design](data, date)}</svg>`;
}

export const renderSiteCard = design => render(design);
export const renderPostCard = post => {
  const date = getPublishedDate(post).toLocaleDateString('en-US', {
    timeZone: 'America/Chicago', month: '2-digit', day: '2-digit', year: 'numeric'
  }).replaceAll('/', ' / ');
  return render(designFor(post.data), post.data, date);
};
