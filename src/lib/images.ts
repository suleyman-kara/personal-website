// Sizes and resized copies of the images under public/, written by scripts/images.mjs.
import manifest from '@/data/images.json';

interface ImageInfo {
  width: number;
  height: number;
  /** URL prefix and widths of the WebP copies; vector images have none. */
  base?: string;
  widths?: number[];
}

const IMAGES = manifest as Record<string, ImageInfo | undefined>;

/** width, height and srcset for an image under public/ ('/projects/suiz-v2.jpg'); empty for anything else. */
export function imageAttrs(src: string): { width?: number; height?: number; srcSet?: string } {
  const info = IMAGES[src];
  if (!info) return {};
  const { width, height, base, widths } = info;
  const srcSet = base && widths?.length ? widths.map((w) => `${base}-${w}.webp ${w}w`).join(', ') : undefined;
  return { width, height, srcSet };
}
