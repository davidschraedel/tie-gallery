import type { ImageMetadata } from 'astro';

export interface GallerySlide {
  src: ImageMetadata;
  alt: string;
}

const imageModules = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/*.{jpeg,jpg,png,webp,avif,JPEG,JPG,PNG,WEBP,AVIF}',
  { eager: true }
);

export const gallerySlides: GallerySlide[] = Object.entries(imageModules)
  .sort(([pathA], [pathB]) => pathA.localeCompare(pathB, undefined, { numeric: true }))
  .map(([, mod], index) => ({
    src: mod.default,
    alt: `Tie 2.0 studio look ${index + 1}`,
  }));
