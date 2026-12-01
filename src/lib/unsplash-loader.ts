type UnsplashLoaderOptions = { src: string; width: number; quality?: number };

export default function unsplashLoader({ src, width, quality }: UnsplashLoaderOptions): string {
  const imageUrl = new URL(src);
  if (imageUrl.hostname !== 'images.unsplash.com') {
    throw new Error(`Unsupported image host: ${imageUrl.hostname}`);
  }

  imageUrl.searchParams.set('auto', 'format');
  imageUrl.searchParams.set('fit', 'crop');
  imageUrl.searchParams.set('w', String(width));
  imageUrl.searchParams.set('q', String(quality ?? 75));
  return imageUrl.toString();
}
