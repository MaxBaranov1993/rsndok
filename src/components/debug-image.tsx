'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { getProxiedImageUrl, checkImageAvailability } from '@/lib/image-utils';

interface DebugImageProps {
  src: string;
  alt: string;
  className?: string;
}

export function DebugImage({ src, alt, className }: DebugImageProps) {
  const [imageError, setImageError] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [isAvailable, setIsAvailable] = useState<boolean | null>(null);
  const [proxiedUrl, setProxiedUrl] = useState('');

  useEffect(() => {
    if (src) {
      const proxied = getProxiedImageUrl(src);
      setProxiedUrl(proxied);
      
      // Проверяем доступность изображения
      checkImageAvailability(proxied).then(setIsAvailable);
    }
  }, [src]);

  const handleError = () => {
    console.error('Image failed to load:', {
      original: src,
      proxied: proxiedUrl,
      available: isAvailable
    });
    setImageError(true);
  };

  const handleLoad = () => {
    console.log('Image loaded successfully:', {
      original: src,
      proxied: proxiedUrl
    });
    setImageLoaded(true);
  };

  return (
    <div className={cn('relative', className)}>
      {/* Debug info */}
      <div className="absolute top-0 left-0 bg-black bg-opacity-75 text-white text-xs p-1 z-10 max-w-full">
        <div className="truncate">Original: {src}</div>
        <div className="truncate">Proxied: {proxiedUrl}</div>
        <div>Status: {imageError ? 'ERROR' : imageLoaded ? 'LOADED' : 'LOADING'}</div>
        <div>Available: {isAvailable === null ? 'CHECKING' : isAvailable ? 'YES' : 'NO'}</div>
      </div>
      
      {/* Image */}
      <div className="aspect-square bg-gray-100 overflow-hidden relative">
        {!imageError && proxiedUrl ? (
          <Image
            src={proxiedUrl}
            alt={alt}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            onError={handleError}
            onLoad={handleLoad}
            unoptimized
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-red-500">
            <div className="text-center">
              <svg className="w-8 h-8 mx-auto mb-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              <div className="text-xs">Ошибка загрузки</div>
              {proxiedUrl && (
                <div className="text-xs mt-1 text-gray-400">
                  {proxiedUrl !== src ? 'через прокси' : 'прямая загрузка'}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
