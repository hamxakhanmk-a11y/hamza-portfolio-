// Photos uploaded in the CMS are stored full size (often 2 MB+ PNGs). This sends them through the website's
// image optimiser instead: a WebP sized for the screen, usually a tenth of the download.
// (Widths must be one of Next.js's image sizes, e.g. 640, 1080, 1200, 1920; quality 75 is the allowed default.)
const STORAGE = /^https:\/\/[a-z0-9-]+\.supabase\.co\/storage\/v1\/object\/public\//i;
const VIDEO = /\.(mp4|webm|ogv|ogg|mov|m4v)(?:[?#]|$)/i;

export function optimizedImage(url, width = 1920) {
  if (!url || !STORAGE.test(url) || VIDEO.test(url)) return url;
  return `/_next/image?url=${encodeURIComponent(url)}&w=${width}&q=75`;
}
