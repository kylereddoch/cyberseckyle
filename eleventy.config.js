/**
 * Most adjustments must be made in `./src/_config/*`
 *
 * Hint VS Code for eleventyConfig autocompletion.
 * © Henry Desroches - https://gist.github.com/xdesro/69583b25d281d055cd12b144381123bf
 * @param {import("@11ty/eleventy/src/UserConfig")} eleventyConfig -
 * @returns {Object} -
 */

// register dotenv for process.env.* variables to pickup
import dotenv from 'dotenv';
dotenv.config({ path: '.env' });

// add yaml support
import yaml from 'js-yaml';

// ✅ NEW: node fs/path for base64 font embedding in SVGs
import fs from 'node:fs';
import path from 'node:path';
import postcss from 'postcss';
import cssnano from 'cssnano';
import esbuild from 'esbuild';

//  config import
import {
  categoryList,
  getPublishedDate,
  getApps,
  getAllPosts,
  getBlogEntries,
  getJournalPosts,
  getNotes,
  getNowPosts,
  getPosts,
  getProjects,
  getNewsletterIssues,
  showInSitemap,
  tagList
} from './src/_config/collections.js';
import {homeHighlights} from './src/_config/home-highlights.js';
import {renderPostCard, renderSiteCard} from './src/_config/og/cards.js';
import events from './src/_config/events.js';
import filters from './src/_config/filters.js';
import dateFilters from './src/_config/filters/oldpost.js';
import plugins from './src/_config/plugins.js';
import shortcodes from './src/_config/shortcodes.js';
import { articleHeadings } from './src/_config/filters/article-headings.js';
import { articleCallout, articleDetails, articleSteps } from './src/_config/shortcodes/article-components.js';
import { buildAllJs } from './src/_config/plugins/js-config.js';
import { articleDownloads } from './src/_config/plugins/article-downloads.js';

// reading time plugin
import readingTime from 'eleventy-plugin-reading-time';

const tagColors = JSON.parse(
  fs.readFileSync(path.join(process.cwd(), 'src/_data/tagColors.json'), 'utf8')
);

const getTagColor = tag => {
  if (!tag) return '#6b7280';
  const key = String(tag).toLowerCase();
  if (tagColors[key]) return tagColors[key];

  let hash = 0;
  for (let i = 0; i < key.length; i++) {
    hash = (hash * 31 + key.charCodeAt(i)) >>> 0;
  }

  const hue = hash % 360;
  return `hsl(${hue} 65% 45%)`;
};

const colorToRgb = color => {
  const value = String(color || '').trim();
  const hex = value.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);

  if (hex) {
    const normalized = hex[1].length === 3
      ? hex[1].split('').map(char => char + char).join('')
      : hex[1];

    return {
      r: parseInt(normalized.slice(0, 2), 16),
      g: parseInt(normalized.slice(2, 4), 16),
      b: parseInt(normalized.slice(4, 6), 16)
    };
  }

  const hsl = value.match(/^hsl\(\s*([\d.]+)\s+([\d.]+)%\s+([\d.]+)%\s*\)$/i);
  if (!hsl) return null;

  const h = (Number(hsl[1]) % 360) / 360;
  const s = Number(hsl[2]) / 100;
  const l = Number(hsl[3]) / 100;
  const hueToRgb = (p, q, t) => {
    let next = t;
    if (next < 0) next += 1;
    if (next > 1) next -= 1;
    if (next < 1 / 6) return p + (q - p) * 6 * next;
    if (next < 1 / 2) return q;
    if (next < 2 / 3) return p + (q - p) * (2 / 3 - next) * 6;
    return p;
  };

  if (s === 0) {
    const channel = Math.round(l * 255);
    return { r: channel, g: channel, b: channel };
  }

  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;

  return {
    r: Math.round(hueToRgb(p, q, h + 1 / 3) * 255),
    g: Math.round(hueToRgb(p, q, h) * 255),
    b: Math.round(hueToRgb(p, q, h - 1 / 3) * 255)
  };
};

const relativeLuminance = ({ r, g, b }) => {
  const channels = [r, g, b].map(channel => {
    const normalized = channel / 255;
    return normalized <= 0.03928
      ? normalized / 12.92
      : ((normalized + 0.055) / 1.055) ** 2.4;
  });

  return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
};

const contrastRatio = (first, second) => {
  const l1 = relativeLuminance(first);
  const l2 = relativeLuminance(second);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);

  return (lighter + 0.05) / (darker + 0.05);
};

const readableTagTextColor = tag => {
  const rgb = colorToRgb(getTagColor(tag));
  if (!rgb) return '#ffffff';

  const black = { r: 0, g: 0, b: 0 };
  const white = { r: 255, g: 255, b: 255 };

  return contrastRatio(rgb, black) >= contrastRatio(rgb, white) ? '#000000' : '#ffffff';
};

const getBuiltAssetFiles = dir => {
  if (!fs.existsSync(dir)) return [];

  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const absolutePath = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      return getBuiltAssetFiles(absolutePath);
    }

    if (!entry.isFile()) return [];
    if (!/\.(css|js)$/i.test(entry.name)) return [];
    if (/\.min\.(css|js)$/i.test(entry.name)) return [];

    return [absolutePath];
  });
};

const getMinifiedAssetPath = file => file.replace(/\.(css|js)$/i, '.min.$1');

const minifyBuiltAssets = async ({ directories, dir } = {}) => {
  const outputDir = path.resolve(directories?.output || dir?.output || 'dist');
  const files = getBuiltAssetFiles(outputDir);

  await Promise.all(files.map(async file => {
    const minifiedPath = getMinifiedAssetPath(file);
    const source = fs.readFileSync(file, 'utf8');

    if (file.endsWith('.css')) {
      const result = await postcss([cssnano({ preset: ['default', { svgo: false }] })]).process(source, {
        from: file,
        to: minifiedPath
      });

      fs.writeFileSync(minifiedPath, result.css);
      return;
    }

    const result = await esbuild.transform(source, {
      legalComments: 'none',
      loader: 'js',
      minify: true,
      target: 'es2020'
    });

    fs.writeFileSync(minifiedPath, result.code);
  }));
};

const normalizeWebmentionTarget = value => {
  if (!value) return '';

  try {
    const parsed = new URL(String(value));
    parsed.hash = '';
    parsed.search = '';
    const pathname = parsed.pathname.replace(/\/+$/, '') || '/';
    return `${parsed.origin}${pathname === '/' ? '/' : pathname}`;
  } catch {
    return String(value)
      .split('#')[0]
      .split('?')[0]
      .replace(/\/+$/, '');
  }
};


// Mastodon Direct-Embed: bleed-friendly, auto-height reliable
async function mastodonEmbedShortcode(statusUrl, maxWidth = 720, layout = 'normal') {
  try {
    const u = new URL(String(statusUrl));
    const embedSrc = `${u.origin}${u.pathname}/embed`;
    const scriptSrc = `${u.origin}/embed.js`;
    const w = Math.max(1, Number(maxWidth) || 720);
    const bleed = String(layout).toLowerCase() === 'bleed';

    // Wrapper:
    // - normal: constrained box centered in prose column
    // - bleed: full viewport width, center child, but clamp child width to your cap
    const wrapperStyle = bleed
      ? `style="width:100vw; position:relative; left:50%; right:50%; margin-left:-50vw; margin-right:-50vw; display:grid; place-items:center;"`
      : `style="max-width:${w}px; margin:0 auto;"`;

    // Iframe:
    // - no fixed height; min-height avoids FOUC before resize
    // - in bleed, clamp width with min(100vw, cap)
    const iframeStyle = bleed
      ? `style="width:min(100vw, ${w}px); border:0; display:block; overflow:hidden; min-height:300px;"`
      : `style="width:100%; border:0; display:block; overflow:hidden; min-height:300px;"`;

    // Important: load embed.js first (non-async), then render iframe
    // Also avoid duplicate loads by guarding with an ID per origin.
    const loaderId = `masto-embed-loader-${u.origin.replace(/[^a-z0-9]/gi, '')}`;
    const loader = `
<script>
  (function(id, src){
    if (!document.getElementById(id)) {
      var s = document.createElement('script');
      s.id = id; s.src = '${scriptSrc}';
      document.head.appendChild(s);
    }
  })('${loaderId}', '${scriptSrc}');
</script>`.trim();

    return `
${loader}
<div class="mastodon-embed-wrapper" ${wrapperStyle}>
  <iframe
    class="mastodon-embed"
    src="${embedSrc}"
    ${iframeStyle}
    sandbox="allow-scripts allow-same-origin allow-popups"
    allow="fullscreen"
    loading="lazy"
  ></iframe>
</div>`.trim();

  } catch {
    return `<p><a href="${statusUrl}">${statusUrl}</a></p>`;
  }
}


export default async function (eleventyConfig) {

  eleventyConfig.on('eleventy.before', async () => {
    await buildAllJs();
  });

  eleventyConfig.addWatchTarget('./src/assets/**/*.{css,js,svg,png,jpg,jpeg,webp,gif}');
  eleventyConfig.addWatchTarget('./src/_includes/**/*.{webc}');

  // --------------------- layout aliases
  eleventyConfig.addLayoutAlias('base', 'base.njk');
  eleventyConfig.addLayoutAlias('page', 'page.njk');
  eleventyConfig.addLayoutAlias('post', 'post.njk');
  eleventyConfig.addLayoutAlias('project', 'project.njk');
  eleventyConfig.addLayoutAlias('app', 'app.njk');
  eleventyConfig.addLayoutAlias('redirect', 'redirect.njk');
  eleventyConfig.addLayoutAlias('note', 'note.njk');
  eleventyConfig.addLayoutAlias('journal', 'journal.njk');
  eleventyConfig.addLayoutAlias('tags', 'tags.njk');

  // ---------------------
  // Tag pagination helpers (NEW)
  // ---------------------
  const chunk = (arr, size) => {
    const out = [];
    for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
    return out;
  };

  // Use your existing slugify filter if available, but we can’t call Nunjucks filters here.
  // So we use a safe internal slugify that matches typical Eleventy behavior.
  const slugifyLocal = (str) =>
    String(str)
      .normalize("NFKD")
      .toLowerCase()
      .trim()
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-");

  //	---------------------  Collections
  eleventyConfig.addCollection('posts', getPosts);
  eleventyConfig.addCollection('blogEntries', getBlogEntries);
  eleventyConfig.addCollection('notes', getNotes);
  eleventyConfig.addCollection('journal', getJournalPosts);
  eleventyConfig.addCollection('projects', getProjects);
  eleventyConfig.addCollection('apps', getApps);
  eleventyConfig.addCollection('newsletterIssues', getNewsletterIssues);
  eleventyConfig.addCollection('allPosts', getAllPosts);
  eleventyConfig.addCollection('showInSitemap', showInSitemap);
  eleventyConfig.addCollection('tagList', tagList);
  eleventyConfig.addCollection('categoryList', categoryList);

  // ✅ new now collection
  eleventyConfig.addCollection('nowEntries', getNowPosts);

  // ✅ NEW: feed collection (posts + now)
  eleventyConfig.addCollection('feedEntries', (collectionApi) => {
    const posts = getAllPosts(collectionApi) || [];
    const now = getNowPosts(collectionApi) || [];

    // Merge + dedupe (by URL) + allow opt-out via front matter
    const byUrl = new Map();
    for (const item of [...posts, ...now]) {
      if (!item) continue;
      if (item.data?.excludeFromFeed) continue;
      if (item.data?.eleventyExcludeFromCollections) continue;
      byUrl.set(item.url, item);
    }

    return [...byUrl.values()].sort((a, b) => getPublishedDate(b) - getPublishedDate(a));
  });

  eleventyConfig.addCollection('homeEntries', collectionApi => {
    return getAllPosts(collectionApi).filter(item => !item.data?.excludeFromHome);
  });

  eleventyConfig.addCollection('searchIndex', collectionApi => {
    const getSearchableContent = item => {
      const raw = typeof item?.rawInput === 'string' ? item.rawInput : '';
      return raw
        .replace(/^---[\s\S]*?---/, '')
        .replace(/\s+/g, ' ')
        .trim();
    };

    const getExplicitSearchDate = item => {
      const candidate =
        item?.data?.publishedAt ||
        item?.data?.published_at ||
        item?.data?.actualPublishedAt ||
        item?.data?.actual_published_at ||
        item?.data?.date;
      const date = new Date(candidate);

      return Number.isNaN(date.getTime()) ? undefined : date;
    };

    const contentEntries = getAllPosts(collectionApi).map(item => ({
      id: item.url,
      title: item.data?.title || '',
      seoTitle: item.data?.seoTitle || '',
      description: item.data?.description || '',
      searchIntent: item.data?.searchIntent || '',
      tags: Array.isArray(item.data?.tags) ? item.data.tags.filter(tag => !['posts', 'notes', 'journal'].includes(tag)) : [],
      content: getSearchableContent(item),
      date: getExplicitSearchDate(item)
    }));

    const projectEntries = getProjects(collectionApi).map(item => ({
      id: item.url,
      title: item.data?.title || '',
      seoTitle: item.data?.seoTitle || '',
      description: item.data?.description || item.data?.summary || '',
      searchIntent: item.data?.searchIntent || '',
      tags: [
        item.data?.projectType,
        ...(Array.isArray(item.data?.techStack) ? item.data.techStack : [])
      ].filter(Boolean),
      content: getSearchableContent(item),
      date: getExplicitSearchDate(item)
    }));

    const appEntries = getApps(collectionApi).map(item => ({
      id: item.url,
      title: item.data?.title || '',
      seoTitle: item.data?.seoTitle || '',
      description: item.data?.description || item.data?.summary || '',
      searchIntent: item.data?.searchIntent || '',
      tags: [
        item.data?.appPlatform,
        item.data?.appStatus,
        ...(Array.isArray(item.data?.techStack) ? item.data.techStack : [])
      ].filter(Boolean),
      content: getSearchableContent(item),
      date: getExplicitSearchDate(item)
    }));

    const newsletterEntries = getNewsletterIssues(collectionApi).map(item => ({
      id: item.url,
      title: item.data?.title || '',
      seoTitle: item.data?.seoTitle || '',
      description: item.data?.description || '',
      searchIntent: item.data?.searchIntent || '',
      tags: ['The Defender\u2019s Dispatch', `Issue ${item.data?.issueNumber || ''}`],
      content: getSearchableContent(item),
      date: getExplicitSearchDate(item)
    }));

    const pageEntries = collectionApi
      .getFilteredByGlob('./src/pages/**/*.{md,njk}')
      .filter(item => !item.data?.eleventyExcludeFromCollections && !item.data?.excludeFromSearch)
      .map(item => ({
        id: item.url,
        title: item.data?.title || '',
        seoTitle: item.data?.seoTitle || '',
        description: item.data?.description || '',
        searchIntent: item.data?.searchIntent || '',
        tags: [],
        content: getSearchableContent(item),
        date: getExplicitSearchDate(item)
      }));

    const seen = new Set();
    return [...contentEntries, ...appEntries, ...projectEntries, ...newsletterEntries, ...pageEntries].filter(item => {
      if (!item.id || seen.has(item.id)) return false;
      seen.add(item.id);
      return true;
    });
  });


  // ✅ NEW: paginated “virtual pages” for each tag
  // This powers /tags/<tag>/, /tags/<tag>/1/, /tags/<tag>/2/ ... etc
  eleventyConfig.addCollection('tagPages', function (collectionApi) {
    const postsPerPage = 8; // <- change this to your preferred page size

    // Best effort to align with your existing tagList exclusions
    const excluded = new Set(["all", "nav", "post", "posts", "tagList", "tags"]);

    // Build tag list from all content
    const tagSet = new Set();
    for (const item of collectionApi.getAll()) {
      const tags = item?.data?.tags;
      if (!tags) continue;
      for (const t of tags) {
        if (!t || excluded.has(t)) continue;
        tagSet.add(t);
      }
    }

    const tags = [...tagSet].sort((a, b) =>
      a.localeCompare(b, "en", { sensitivity: "base" })
    );

    const pages = [];

    for (const tag of tags) {
      const slug = slugifyLocal(tag);

      // Pull posts for this tag, newest first
      const allItems = collectionApi.getFilteredByTag(tag).reverse();

      const totalItems = allItems.length;
      const chunks = chunk(allItems, postsPerPage);
      const pageCount = chunks.length;

      // URL scheme:
      // page 1: /tags/<slug>/
      // page 2: /tags/<slug>/1/
      // page 3: /tags/<slug>/2/
      const hrefs = chunks.map((_, i) =>
        i === 0 ? `/tags/${slug}/` : `/tags/${slug}/${i}/`
      );

      const pageNums = hrefs.map((_, i) => i);

      chunks.forEach((items, i) => {
        pages.push({
          tag,
          slug,
          items,        // posts for THIS page
          allItems,     // all posts for the tag
          totalItems,
          size: postsPerPage,
          pageNumber: i,
          pageCount,
          permalink: hrefs[i],

          // This is shaped like Eleventy’s pagination object
          pager: {
            size: postsPerPage,
            pages: pageNums,
            hrefs,
            href: {
              previous: i > 0 ? hrefs[i - 1] : null,
              next: i < hrefs.length - 1 ? hrefs[i + 1] : null,
            },
          },
        });
      });
    }

    return pages;
  });


  // ---------------------  Plugins
  eleventyConfig.addPlugin(plugins.htmlConfig);
  eleventyConfig.addPlugin(plugins.drafts);
  eleventyConfig.addPlugin(articleDownloads);

  eleventyConfig.addPlugin(plugins.EleventyRenderPlugin);
  eleventyConfig.addPlugin(plugins.rss);
  eleventyConfig.addPlugin(plugins.syntaxHighlight);


  eleventyConfig.addPlugin(plugins.webc, {
    components: ['./src/_includes/webc/**/*.webc'],
    useTransform: true
  });

  eleventyConfig.addPlugin(plugins.eleventyImageTransformPlugin, {
    formats: ['webp', 'jpeg'],
    widths: ['auto'],
    htmlOptions: {
      imgAttributes: {
        loading: 'lazy',
        decoding: 'async',
        sizes: 'auto'
      },
      pictureAttributes: {}
    }
  });

  // reading time plugin (provides a tag)
  eleventyConfig.addPlugin(readingTime);

  // "readTime" filter usable as {{ content | readTime }}
  eleventyConfig.addFilter('readTime', (html, opts = {}) => {
    const wpm = opts.wpm || 225;
    const text = String(html || '')
      .replace(/<style[\s\S]*?<\/style>/gi, '')
      .replace(/<script[\s\S]*?<\/script>/gi, '')
      .replace(/<\/?[^>]+(>|$)/g, '')
      .replace(/\s+/g, ' ')
      .trim();
    const words = text ? text.split(' ').length : 0;
    const minutes = Math.max(1, Math.round(words / wpm));
    return `${minutes} min read`;
  });

  // date filters
  Object.keys(dateFilters).forEach(filterName => {
    eleventyConfig.addFilter(filterName, dateFilters[filterName])
  })

  // ---------------------  bundle
  eleventyConfig.addBundle('css', { hoist: true });

  // 	--------------------- Library and Data
  eleventyConfig.setLibrary('md', plugins.markdownLib);
  eleventyConfig.addDataExtension('yaml', contents => yaml.load(contents));

  // --------------------- Filters

  // ✅ NEW: base64 font embedding helper for SVG templates
  // Usage in Nunjucks:
  // {{ 'src/assets/fonts/AtkinsonHyperlegible-Regular.woff2' | fontBase64 }}
  eleventyConfig.addFilter('fontBase64', (relativePath) => {
    try {
      const absPath = path.join(process.cwd(), String(relativePath));
      return fs.readFileSync(absPath).toString('base64');
    } catch (err) {
      console.warn(`[fontBase64] Could not read font file: ${relativePath}`);
      return '';
    }
  });
  eleventyConfig.addAsyncFilter('appendTinylyticsPixel', async (content, postUrl, siteCode) => {
    const renderedContent =
      typeof content === 'string'
        ? content
        : content == null
          ? ''
          : String(await content);

    if (!siteCode || !postUrl) {
      return renderedContent;
    }

    const pixel = `<img src="https://tinylytics.app/pixel/${siteCode}.gif?path=${encodeURIComponent(postUrl)}" alt="" style="width:1px;height:1px;border:0;" />`;
    return `${renderedContent}${pixel}`;
  });

  eleventyConfig.addFilter('toIsoString', filters.toISOString);
  eleventyConfig.addFilter('formatDate', filters.formatDate);
  eleventyConfig.addFilter('publishedDate', filters.getPublishedDate);
  eleventyConfig.addFilter('readableDate', date => filters.formatDate(date, 'MMMM D, YYYY'));
  eleventyConfig.addFilter('readableDateTime', filters.formatArticleDateTime);
  eleventyConfig.addFilter('htmlDateString', date => filters.formatDate(date, 'YYYY-MM-DD'));
  eleventyConfig.addFilter('markdownFormat', filters.markdownFormat);
  eleventyConfig.addFilter('articleHeadings', articleHeadings);
  eleventyConfig.addPairedShortcode('articleCallout', articleCallout);
  eleventyConfig.addPairedShortcode('articleDetails', articleDetails);
  eleventyConfig.addShortcode('articleSteps', articleSteps);
  eleventyConfig.addFilter('homeHighlights', homeHighlights);
  eleventyConfig.addFilter('metaDescription', filters.metaDescription);
  eleventyConfig.addAsyncFilter('feedImage', filters.feedImage);
  eleventyConfig.addFilter('articleImageUrl', filters.articleImageUrl);
  eleventyConfig.addFilter('cdata', filters.cdata);
  eleventyConfig.addFilter('splitlines', filters.splitlines);
  eleventyConfig.addFilter('striptags', filters.striptags);
  eleventyConfig.addFilter('featuredImageCaptionHtml', filters.featuredImageCaptionHtml);
  eleventyConfig.addFilter('shuffle', filters.shuffleArray);
  eleventyConfig.addFilter('alphabetic', filters.sortAlphabetically);
  eleventyConfig.addFilter('slugify', filters.slugifyString);
  eleventyConfig.addFilter('slug', filters.slugifyString);
  eleventyConfig.addFilter('webmentionTarget', normalizeWebmentionTarget);
  eleventyConfig.addFilter('lookup', (obj, key) => {
    if (!obj || typeof obj !== 'object') return undefined;
    return obj[key];
  });
  eleventyConfig.addFilter('merge', (obj, next) => ({
    ...(obj && typeof obj === 'object' ? obj : {}),
    ...(next && typeof next === 'object' ? next : {})
  }));
  eleventyConfig.addFilter('json', (value, spaces = 0) => JSON.stringify(value, null, spaces));
  eleventyConfig.addFilter('head', (arr, n) => {
    if (!Array.isArray(arr)) return arr;
    return n < 0 ? arr.slice(n) : arr.slice(0, n);
  });
  eleventyConfig.addFilter('tagColor', getTagColor);
  eleventyConfig.addFilter('tagTextColor', readableTagTextColor);
  eleventyConfig.addFilter('relatedEntries', (items, currentUrl, currentTags = [], limit = 3) => {
    if (!Array.isArray(items) || !Array.isArray(currentTags) || currentTags.length === 0) {
      return [];
    }

    return items
      .filter(item => item?.url && item.url !== currentUrl)
      .map(item => {
        const tags = Array.isArray(item.data?.tags) ? item.data.tags : [];
        const score = currentTags.filter(tag => tags.includes(tag)).length;
        return { item, score };
      })
      .filter(entry => entry.score > 0)
      .sort((a, b) => b.score - a.score || getPublishedDate(b.item) - getPublishedDate(a.item))
      .slice(0, limit)
      .map(entry => entry.item);
  });

  // Build a Mastodon /share URL
  eleventyConfig.addFilter("mastoShareUrl", (instance, url, text, title, hashtags = []) => {
    try {
      const u = new URL(`https://${instance}/share`);
      if (text) u.searchParams.set("text", text);
      if (url) u.searchParams.set("url", url);
      if (title && !text) u.searchParams.set("title", title);
      if (Array.isArray(hashtags) && hashtags.length) {
        u.searchParams.set("hashtags", hashtags.join(","));
      }
      return u.toString();
    } catch {
      return "#";
    }
  });

  eleventyConfig.addFilter('split', (str, sep) => String(str).split(sep));

  // --------------------- Shortcodes
  eleventyConfig.addShortcode('svg', shortcodes.svgShortcode);
  eleventyConfig.addNunjucksAsyncShortcode('postCard', renderPostCard);
  eleventyConfig.addNunjucksAsyncShortcode('siteCard', renderSiteCard);
  eleventyConfig.addShortcode('image', shortcodes.imageShortcode);
  eleventyConfig.addShortcode('year', () => `${new Date().getFullYear()}`);

  eleventyConfig.addShortcode("affiliateNote", () =>
    '>**Affiliate disclosure**: This article contains affiliate links. If you choose to purchase through these links, I may receive a commission. This helps support my work and does not affect the price you pay. I only recommend products I use and trust. My views are my own.'
  );

  eleventyConfig.addShortcode("affiliateLinks", () =>
    '>**Affiliate disclosure**: Some links many contain affiliate links for products and apps that I use and love. If you choose to purchase through these links, I may receive a commission. This helps support my work and does not affect the price you pay. I only recommend products I use and trust.'
  );

  // ✅ Mastodon direct-embed shortcode registrations
  eleventyConfig.addNunjucksAsyncShortcode('mastodon', mastodonEmbedShortcode);
  eleventyConfig.addLiquidShortcode('mastodon', (url, w, h) => mastodonEmbedShortcode(url, w, h));
  eleventyConfig.addJavaScriptFunction('mastodon', mastodonEmbedShortcode);

  // --------------------- Events ---------------------
  eleventyConfig.on('eleventy.after', async event => {
    await events.svgToJpeg(event);
    await minifyBuiltAssets(event);
  });

  // --------------------- Passthrough File Copy
  ['src/assets/fonts/', 'src/assets/images/template', 'src/assets/og-images'].forEach(path =>
    eleventyConfig.addPassthroughCopy(path)
  );

  eleventyConfig.addPassthroughCopy({
    // -- to root
    'src/assets/images/favicon/*': '/',
    // -- node_modules
    'node_modules/lite-youtube-embed/src/lite-yt-embed.{css,js}': `assets/components/`
  });

  eleventyConfig.addPassthroughCopy({
    "node_modules/@daviddarnes/mastodon-post/mastodon-post.js": "assets/js/mastodon-post.js",
  });

  eleventyConfig.addPassthroughCopy({ "src/assets/svg": "assets/svg" });
  eleventyConfig.addPassthroughCopy({ "src/assets/starter": "assets/starter" });

  eleventyConfig.addPassthroughCopy({
    "node_modules/@zachleat/snow-fall/snow-fall.js":
      "assets/scripts/components/snow-fall.js",
  });

  eleventyConfig.addPassthroughCopy({
    "src/assets/images/buttons": "assets/images/buttons"
  });

  eleventyConfig.addPassthroughCopy({
    "src/assets/images/logo.png": "assets/images/logo.png",
    "src/assets/images/kyle-reddoch.jpg": "assets/images/kyle-reddoch.jpg",
    "src/assets/images/cyberseckyle-logo-square.png": "assets/images/cyberseckyle-logo-square.png"
  });

  eleventyConfig.addPassthroughCopy({
    "src/assets/images/cyberseckyle-newsletter-logo-horizontal.png":
      "assets/images/cyberseckyle-newsletter-logo-horizontal.png"
  });

  // Project social metadata and article schema reference the original hero URL.
  eleventyConfig.addPassthroughCopy({
    "src/assets/images/drift-hero.png": "assets/images/drift-hero.png"
  });

  // BudgetDenied app sharing and article schema use the original hero URL.
  eleventyConfig.addPassthroughCopy({
    "src/assets/images/budget-denied-hero.png": "assets/images/budget-denied-hero.png"
  });

  // Keep the published article's original hero URL available to structured data.
  eleventyConfig.addPassthroughCopy({
    "src/assets/images/inactive-edr-agents-visibility-exceptions-msp.webp":
      "assets/images/inactive-edr-agents-visibility-exceptions-msp.webp"
  });

  for (const chart of ['acronis-hosting-builds', 'windows-laps-rotation-events']) {
    const path = `assets/images/${chart}.webp`;
    eleventyConfig.addPassthroughCopy({ [`src/${path}`]: path });
  }

  eleventyConfig.addPassthroughCopy({
    "src/assets/images/iphone-duo-best-buy-preorder-delayed.jpg":
      "assets/images/iphone-duo-best-buy-preorder-delayed.jpg"
  });

  // Article links and social metadata use the original Duo screenshot URLs.
  eleventyConfig.addPassthroughCopy({
    "src/assets/images/iphone-duo-cyberseckyle-*.png": "assets/images"
  });

  // Personal review photos follow their article's publication state. Keep full
  // photo links and hero/schema URLs working once the scheduled date arrives.
  // Draft/future previews can include them without publishing them early.
  const reviewPhotoArticles = {
    cassette: 'cassette-player',
    lume: 'lume-recipe-manager',
    moneycoach: 'moneycoach-budget-planner',
    showcase: 'showcase-movie-tv-tracker',
    typedraw: 'typedraw-notebook'
  };
  for (const [app, article] of Object.entries(reviewPhotoArticles)) {
    const source = fs.readFileSync(`src/posts/2026/2026-11-02-${article}-review.md`, 'utf8');
    const frontMatter = yaml.load(source.match(/^---\r?\n([\s\S]*?)\r?\n---/)[1]);
    const previewRequested = process.env.BUILD_DRAFTS || process.argv.includes('--serve') || process.argv.includes('--watch');
    const draftPreview = previewRequested && process.env.ELEVENTY_ENV !== 'production';
    const publishDate = new Date(frontMatter.date);
    const dateReached = !Number.isNaN(publishDate.getTime()) && publishDate <= new Date();
    if (draftPreview || (!frontMatter.draft && (dateReached || process.env.BUILD_FUTURE))) {
      const directory = `assets/images/app-reviews-2026-11-05/${app}`;
      eleventyConfig.addPassthroughCopy({ [`src/${directory}`]: directory });
    }
  }

  // Keep this article's original schema image available with the article,
  // including local draft previews, without shipping the draft asset early.
  const quarantineArticle = fs.readFileSync('src/posts/2026/2026-11-12-quarantine-is-a-starting-point-not-a-closed-security-ticket.md', 'utf8');
  const quarantineMetadata = yaml.load(quarantineArticle.match(/^---\r?\n([\s\S]*?)\r?\n---/)[1]);
  const quarantinePreviewRequested = process.env.BUILD_DRAFTS || process.argv.includes('--serve') || process.argv.includes('--watch');
  const quarantineDraftPreview = quarantinePreviewRequested && process.env.ELEVENTY_ENV !== 'production';
  const quarantineDate = new Date(quarantineMetadata.date);
  const quarantineDateReached = !Number.isNaN(quarantineDate.getTime()) && quarantineDate <= new Date();
  if (quarantineDraftPreview || (!quarantineMetadata.draft && (quarantineDateReached || process.env.BUILD_FUTURE))) {
    const quarantineImage = quarantineMetadata.featuredImage.replace(/^\//, '');
    eleventyConfig.addPassthroughCopy({ [`src/${quarantineImage}`]: quarantineImage });
  }

  // Keep the outage article's original hero/schema URL available only with
  // its article, including local previews while it remains a draft.
  const outageArticle = fs.readFileSync('src/posts/2026/2026-11-13-microsoft-365-global-outage-business-schools-msps.md', 'utf8');
  const outageMetadata = yaml.load(outageArticle.match(/^---\r?\n([\s\S]*?)\r?\n---/)[1]);
  const outagePreviewRequested = process.env.BUILD_DRAFTS || process.argv.includes('--serve') || process.argv.includes('--watch');
  const outageDraftPreview = outagePreviewRequested && process.env.ELEVENTY_ENV !== 'production';
  const outageDate = new Date(outageMetadata.date);
  const outageDateReached = !Number.isNaN(outageDate.getTime()) && outageDate <= new Date();
  if (outageDraftPreview || (!outageMetadata.draft && (outageDateReached || process.env.BUILD_FUTURE))) {
    const outageImage = outageMetadata.featuredImage.replace(/^\//, '');
    eleventyConfig.addPassthroughCopy({ [`src/${outageImage}`]: outageImage });
  }

  // Keep the PQC article's original structured-data image available with its
  // page, while leaving the draft artwork out of ordinary production builds.
  const pqcArticle = fs.readFileSync('src/posts/2026/2026-12-03-post-quantum-cryptography-work-home.md', 'utf8');
  const pqcMetadata = yaml.load(pqcArticle.match(/^---\r?\n([\s\S]*?)\r?\n---/)[1]);
  const pqcPreviewRequested = process.env.BUILD_DRAFTS || process.argv.includes('--serve') || process.argv.includes('--watch');
  const pqcDraftPreview = pqcPreviewRequested && process.env.ELEVENTY_ENV !== 'production';
  const pqcDate = new Date(pqcMetadata.date);
  const pqcDateReached = !Number.isNaN(pqcDate.getTime()) && pqcDate <= new Date();
  if (pqcDraftPreview || (!pqcMetadata.draft && (pqcDateReached || process.env.BUILD_FUTURE))) {
    const pqcImage = pqcMetadata.featuredImage.replace(/^\//, '');
    eleventyConfig.addPassthroughCopy({ [`src/${pqcImage}`]: pqcImage });
  }

  // --------------------- general config
  return {
    markdownTemplateEngine: 'njk',

    dir: {
      output: 'dist',
      input: 'src',
      includes: '_includes',
      layouts: '_layouts'
    }
  };
}
