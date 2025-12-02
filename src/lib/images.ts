import data from './placeholder-images.json';
import type { ImagePlaceholder } from './placeholder-images';

export function getPlaceholderImage(id: string): ImagePlaceholder | undefined {
  return data.placeholderImages.find((img) => img.id === id);
}
