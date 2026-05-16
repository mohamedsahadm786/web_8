/**
 * Image slot resolver.
 * Real photos live in src/images/<folder>/. They are matched by file name
 * (without extension) so swapping a photo never needs a code change.
 */
const modules = import.meta.glob('../images/**/*.{jpg,jpeg,png,webp,gif,avif,mp4,webm,mov}', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>;

/** map "folder/name" (no extension) -> url */
const registry: Record<string, string> = {};
for (const [path, url] of Object.entries(modules)) {
  const m = path.match(/\.\.\/images\/(.+)\.[^.]+$/);
  if (m) registry[m[1].toLowerCase()] = url;
}

const VIDEO_RE = /\.(mp4|webm|mov)$/i;

/** Resolve a slot like "hero/home-hero-background-image". Returns url or null. */
export function img(slot: string): string | null {
  return registry[slot.toLowerCase()] ?? null;
}

/** Is the resolved asset for this slot a video file? */
export function isVideo(slot: string): boolean {
  const url = img(slot);
  return !!url && VIDEO_RE.test(url);
}

export function productImg(slug: string): string | null {
  return img(`products/${slug}`);
}

/** Gallery images for a product: <slug>_1 .. <slug>_4 (falls back to product img). */
export function galleryImgs(slug: string): string[] {
  const out: string[] = [];
  for (let i = 1; i <= 4; i++) {
    const u = img(`product-gallery/${slug}_${i}`);
    if (u) out.push(u);
  }
  if (out.length === 0) {
    const p = productImg(slug);
    if (p) out.push(p);
  }
  return out;
}
