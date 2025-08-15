/**
 * Преобразует URL изображения в прокси URL для обхода CORS
 */
export function getProxiedImageUrl(originalUrl: string): string {
  if (!originalUrl) return '';
  
  try {
    // Если URL уже относительный или локальный, возвращаем как есть
    if (originalUrl.startsWith('/') || originalUrl.startsWith('data:')) {
      return originalUrl;
    }
    
    // Проверяем, является ли URL валидным
    const url = new URL(originalUrl);
    
    // Разрешенные домены для прокси
    const allowedDomains = ['test.pavlovdd.ru', 'pavlovdd.ru', 'picsum.photos'];
    
    if (allowedDomains.includes(url.hostname)) {
      // Используем прокси для разрешенных доменов
      const encodedUrl = encodeURIComponent(originalUrl);
      return `/api/proxy-image?url=${encodedUrl}`;
    }
    
    // Для других доменов возвращаем оригинальный URL
    return originalUrl;
    
  } catch (error) {
    console.error('Error processing image URL:', error);
    return originalUrl;
  }
}

/**
 * Проверяет, доступно ли изображение
 */
export async function checkImageAvailability(url: string): Promise<boolean> {
  try {
    const response = await fetch(url, { method: 'HEAD' });
    return response.ok;
  } catch {
    return false;
  }
}

/**
 * Получает размеры изображения
 */
export function getImageDimensions(url: string): Promise<{ width: number; height: number }> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      resolve({ width: img.width, height: img.height });
    };
    img.onerror = () => {
      reject(new Error('Failed to load image'));
    };
    img.src = url;
  });
}
