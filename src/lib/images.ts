import type { ImageMetadata } from 'astro';

const all = import.meta.glob<{ default: ImageMetadata }>('/src/assets/**/*.{jpg,jpeg,png,webp,avif}', {
  eager: true,
});

/**
 * Resolves CMS image paths (e.g. "/src/assets/uploads/photo.jpg" or
 * "images/hero-lake.webp") to optimisable image metadata.
 */
export function img(path?: string | null): ImageMetadata | undefined {
  if (!path) return undefined;
  const clean = path.replace(/^\.?\/?(src\/)?(assets\/)?/, '');
  const key = `/src/assets/${clean}`;
  return all[key]?.default;
}
