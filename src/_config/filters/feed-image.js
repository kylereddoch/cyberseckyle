import Image from '@11ty/eleventy-img';
import {slugifyString} from './slugify.js';

const absoluteUrl = (path, siteUrl) => {
  if (!path) return '';

  try {
    return new URL(path, siteUrl).href;
  } catch {
    return path;
  }
};

const sourceImagePath = imagePath => {
  if (!imagePath || /^https?:\/\//i.test(imagePath)) {
    return imagePath;
  }

  return imagePath.startsWith('./src') ? imagePath : `./src${imagePath}`;
};

const imageOptions = {
  formats: ['webp', 'jpeg'],
  widths: ['auto'],
  urlPath: '/img/',
  outputDir: './dist/img/'
};

// Match Eleventy's rendered <picture> rather than linking an unpublished source.
// Keep these widths in sync with post.njk. Notes use the transform default.
export const articleImageUrl = (imagePath, layout) => {
  if (!imagePath?.startsWith('/assets/images/')) return imagePath;
  const metadata = Image.statsSync(sourceImagePath(imagePath), {
    ...imageOptions, widths: layout === 'post' ? [480, 768, 960] : ['auto']
  });
  return metadata.jpeg?.at(-1)?.url || imagePath;
};

const transformedImageUrl = async imagePath => {
  const metadata = await Image(sourceImagePath(imagePath), imageOptions);

  return metadata.jpeg?.[0]?.url || metadata.webp?.[0]?.url || imagePath;
};

export const feedImage = async (post, meta = {}) => {
  const data = post?.data || {};
  const heroImage = data.featuredImage || data.featured_image;
  const defaultImage = meta.ogDefaults?.[data.ogStyle] || meta.opengraph_default || '/assets/og-images/site-after-hours.jpeg';
  const defaultAlt = meta.opengraph_default_alt || meta.siteDescription || '';

  if (heroImage) {
    return {
      url: absoluteUrl(await transformedImageUrl(heroImage), meta.url),
      alt: data.featuredImageAlt || data.featured_image_alt || data.alt || data.title || defaultAlt
    };
  }

  if (data.title) {
    return {
      url: absoluteUrl(`/assets/og-images/${data.slug || slugifyString(String(data.title))}-preview.jpeg`, meta.url),
      alt: data.title
    };
  }

  return {
    url: absoluteUrl(defaultImage, meta.url),
    alt: defaultAlt
  };
};
