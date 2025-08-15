import Image from 'next/image';
import { cn } from '@/lib/utils';

interface PicsumImageProps {
  width: number;
  height: number;
  alt?: string;
  className?: string;
  priority?: boolean;
  quality?: number;
  placeholder?: 'blur' | 'empty';
  blurDataURL?: string;
  sizes?: string;
  random?: number | string;
  grayscale?: boolean;
}

export function PicsumImage({
  width,
  height,
  alt = 'Случайное изображение',
  className,
  priority = false,
  quality = 75,
  placeholder = 'empty',
  blurDataURL,
  sizes,
  random,
  grayscale = false,
}: PicsumImageProps) {
  // Формируем URL для Picsum.photos
  const randomParam = random ? `?random=${random}` : `?random=${Math.random()}`;
  const grayscaleParam = grayscale ? '&grayscale' : '';
  const src = `https://picsum.photos/${width}/${height}${randomParam}${grayscaleParam}`;

  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      className={cn(className)}
      priority={priority}
      quality={quality}
      placeholder={placeholder}
      blurDataURL={blurDataURL}
      sizes={sizes}
    />
  );
}

// Компонент для responsive изображений с fill
interface PicsumImageFillProps {
  alt?: string;
  className?: string;
  priority?: boolean;
  quality?: number;
  placeholder?: 'blur' | 'empty';
  blurDataURL?: string;
  sizes?: string;
  random?: number | string;
  grayscale?: boolean;
  aspectRatio?: 'square' | 'video' | 'custom';
  customHeight?: string;
}

export function PicsumImageFill({
  alt = 'Случайное изображение',
  className,
  priority = false,
  quality = 75,
  placeholder = 'empty',
  blurDataURL,
  sizes = '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw',
  random,
  grayscale = false,
  aspectRatio = 'square',
  customHeight,
}: PicsumImageFillProps) {
  // Формируем URL для Picsum.photos (используем большие размеры для лучшего качества)
  const randomParam = random ? `?random=${random}` : `?random=${Math.random()}`;
  const grayscaleParam = grayscale ? '&grayscale' : '';
  const src = `https://picsum.photos/800/800${randomParam}${grayscaleParam}`;

  // Определяем классы контейнера в зависимости от aspect ratio
  const containerClasses = cn(
    'relative bg-gray-100 overflow-hidden',
    {
      'aspect-square': aspectRatio === 'square',
      'aspect-video': aspectRatio === 'video',
    },
    customHeight && `h-[${customHeight}]`,
    className
  );

  return (
    <div className={containerClasses}>
      <Image
        src={src}
        alt={alt}
        fill
        className="object-cover"
        priority={priority}
        quality={quality}
        placeholder={placeholder}
        blurDataURL={blurDataURL}
        sizes={sizes}
      />
    </div>
  );
}
