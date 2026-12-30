import {openSync} from 'fontkit';

// Use the same glyphs to measure and draw, including on the Linux Pages runner.
export const display = openSync('src/assets/fonts/redhat/red-hat-display-v7-latin-900.woff2');
export const body = openSync('src/assets/fonts/atkinson/atkinson-hyperlegible-regular.woff2');
export const bold = openSync('src/assets/fonts/atkinson/atkinson-hyperlegible-bold.woff2');
const serifPath = 'node_modules/@fontsource/source-serif-4/files/source-serif-4-latin-700-';
export const serif = openSync(serifPath + 'normal.woff2');
export const italic = openSync(serifPath + 'italic.woff2');

export const escapeXml = text => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

function shape(text, font) {
  const run = font.layout(text);
  return {run, width: run.advanceWidth / font.unitsPerEm, font};
}

function draw({run, font}, x, y, size, color) {
  const scale = size / font.unitsPerEm;
  let pen = 0;
  const paths = run.glyphs.map((glyph, i) => {
    const {xOffset, yOffset, xAdvance} = run.positions[i];
    const left = pen + xOffset;
    pen += xAdvance;
    return glyph.path.commands.length
      ? `<path transform="translate(${left} ${yOffset})" d="${glyph.path.toSVG()}"/>` : '';
  });
  return `<g fill="${color}" transform="translate(${x} ${y}) scale(${scale} ${-scale})">${paths.join('')}</g>`;
}

export function label(text, font, size, x, y, color, align = 'left', maxWidth = 1200) {
  const word = shape(text, font);
  size = Math.min(size, maxWidth / word.width);
  const offset = align === 'right' ? 1 : align === 'center' ? 0.5 : 0;
  return draw(word, x - offset * word.width * size, y, size, color);
}

export function highlightFor(title, override) {
  if (override === false) return '';
  if (typeof override === 'string') {
    const phrase = override.trim();
    if (!title.includes(phrase)) console.warn(`[og] Highlight not found in "${title}": ${phrase}`);
    return title.includes(phrase) ? phrase : '';
  }
  return title.match(/^Security Signal Weekly:\s*(.+)$/i)?.[1]
    || title.match(/\(Weeks? [^()]+\)$/i)?.[0]
    || title.match(/[.!?]\s+([^.!?]+\?)$/)?.[1] || '';
}

// Minimize ragged lines, preferring a new line at the start of a highlighted
// phrase. A long highlight can span lines without changing its color.
function wrap(words, limit, space, separateHighlight) {
  const cost = Array(words.length + 1).fill(Infinity);
  const next = [];
  cost[words.length] = 0;
  for (let i = words.length - 1; i >= 0; i--) {
    let width = 0;
    for (let j = i; j < words.length; j++) {
      width += words[j].width + (j === i ? 0 : space);
      if (width > limit) break;
      const mixed = words[i].accent !== words[j].accent;
      if (separateHighlight && mixed) break;
      const score = (1 - width / limit) ** 2 + (mixed ? 0.32 : 0) + cost[j + 1];
      if (score < cost[i]) {
        cost[i] = score;
        next[i] = j + 1;
      }
    }
  }
  if (!Number.isFinite(cost[0])) return [];
  const lines = [];
  for (let i = 0; i < words.length; i = next[i]) lines.push(words.slice(i, next[i]));
  return lines;
}

export function headline(data, {font, accentFont = font, ink, accent, x, y, width, height, maxSize}) {
  const title = data.title.trim().replace(/\s+/g, ' ');
  const highlight = highlightFor(title, data.ogHighlight);
  const start = title.indexOf(highlight);
  const end = start + highlight.length;
  const space = shape(' ', font).width;
  const words = Array.from(title.matchAll(/\S+/g), match => {
    const active = highlight && match.index < end && match.index + match[0].length > start;
    return {...shape(match[0], active ? accentFont : font), accent: Boolean(active)};
  });

  function fit(separate, max, min) {
    for (let size = max; size >= min; size--) {
      const lines = wrap(words, width / size, space, separate);
      const step = size * 1.09;
      const block = (lines.length - 1) * step + size;
      if (lines.length && block <= height) return {size, lines, step, block};
    }
  }
  const best = fit(false, maxSize, 1);
  if (!best) throw new Error(`Cannot fit OG title: ${title}`);
  // Allow a modest reduction to keep a trailing question or week label intact.
  const separate = highlight && end === title.length && fit(true, best.size, best.size * .9);
  const {size, lines, step, block} = separate || best;
  let baseline = y + (height - block) / 2 + size * 0.78;
  let svg = '';
  for (const line of lines) {
    let left = x;
    for (const word of line) {
      svg += draw(word, left, baseline, size, word.accent ? accent : ink);
      left += size * (word.width + space);
    }
    baseline += step;
  }
  return svg;
}
