import type { ImgHTMLAttributes } from 'react';
import { imageAttrs } from '@/lib/images';

/**
 * An image from public/ with its real size (no layout shift) and WebP copies to pick from.
 * `sizes` says how wide it is on screen. `priority` is for the one image at the top of a page.
 */
export default function Img({
  src,
  alt,
  sizes,
  priority = false,
  ...rest
}: Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'srcSet' | 'loading' | 'fetchPriority'> & {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
}) {
  const { srcSet, width, height } = imageAttrs(src);
  // `sizes` and `srcSet` come before `src` so the browser never starts on the original first.
  return (
    <img
      width={width}
      height={height}
      {...rest}
      sizes={srcSet ? sizes : undefined}
      srcSet={srcSet}
      src={src}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
    />
  );
}
