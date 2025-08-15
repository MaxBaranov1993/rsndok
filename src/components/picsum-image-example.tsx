import Image from 'next/image';
import { cn } from '@/lib/utils';

interface PicsumImageExampleProps {
  className?: string;
}

export function PicsumImageExample({ className }: PicsumImageExampleProps) {
  return (
    <div className={cn('space-y-6', className)}>
      <h2 className="text-2xl font-bold text-gray-900">Примеры изображений с Picsum.photos</h2>
      
      {/* Пример 1: Фиксированные размеры */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-gray-800">1. Фиксированные размеры (width/height)</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          <div className="space-y-2">
            <Image
              src="https://picsum.photos/300/200?random=1"
              alt="Случайное изображение 1"
              width={300}
              height={200}
              className="rounded-lg shadow-md"
              priority
            />
            <p className="text-sm text-gray-600">300x200px, priority</p>
          </div>
          
          <div className="space-y-2">
            <Image
              src="https://picsum.photos/400/300?random=2"
              alt="Случайное изображение 2"
              width={400}
              height={300}
              className="rounded-lg shadow-md"
            />
            <p className="text-sm text-gray-600">400x300px</p>
          </div>
          
          <div className="space-y-2">
            <Image
              src="https://picsum.photos/250/250?random=3"
              alt="Случайное изображение 3"
              width={250}
              height={250}
              className="rounded-lg shadow-md"
            />
            <p className="text-sm text-gray-600">250x250px, квадрат</p>
          </div>
        </div>
      </div>

      {/* Пример 2: Responsive с fill */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-gray-800">2. Responsive с fill (для контейнеров)</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="relative aspect-video bg-gray-100 rounded-lg overflow-hidden">
            <Image
              src="https://picsum.photos/800/450?random=4"
              alt="Responsive изображение 1"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </div>
          
          <div className="relative aspect-square bg-gray-100 rounded-lg overflow-hidden">
            <Image
              src="https://picsum.photos/600/600?random=5"
              alt="Responsive изображение 2"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </div>
          
          <div className="relative h-64 bg-gray-100 rounded-lg overflow-hidden">
            <Image
              src="https://picsum.photos/700/400?random=6"
              alt="Responsive изображение 3"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </div>
        </div>
      </div>

      {/* Пример 3: С разными стилями */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-gray-800">3. Разные стили и эффекты</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          <div className="group relative overflow-hidden rounded-lg">
            <Image
              src="https://picsum.photos/200/200?random=7"
              alt="Hover эффект"
              width={200}
              height={200}
              className="transition-transform duration-300 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300" />
          </div>
          
          <div className="relative overflow-hidden rounded-lg">
            <Image
              src="https://picsum.photos/200/200?random=8"
              alt="Blur эффект"
              width={200}
              height={200}
              className="blur-sm hover:blur-none transition-all duration-300"
            />
          </div>
          
          <div className="relative overflow-hidden rounded-lg">
            <Image
              src="https://picsum.photos/200/200?random=9"
              alt="Grayscale эффект"
              width={200}
              height={200}
              className="grayscale hover:grayscale-0 transition-all duration-300"
            />
          </div>
          
          <div className="relative overflow-hidden rounded-full">
            <Image
              src="https://picsum.photos/200/200?random=10"
              alt="Круглое изображение"
              width={200}
              height={200}
              className="object-cover"
            />
          </div>
        </div>
      </div>

      {/* Пример 4: С placeholder и loading states */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-gray-800">4. С placeholder и loading states</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="space-y-2">
            <div className="relative aspect-video bg-gray-200 rounded-lg overflow-hidden">
              <Image
                src="https://picsum.photos/600/400?random=11"
                alt="С placeholder"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
                placeholder="blur"
                blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//2Q=="
              />
            </div>
            <p className="text-sm text-gray-600">С blur placeholder</p>
          </div>
          
          <div className="space-y-2">
            <div className="relative aspect-video bg-gray-200 rounded-lg overflow-hidden">
              <Image
                src="https://picsum.photos/600/400?random=12"
                alt="С loading"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
                loading="lazy"
              />
            </div>
            <p className="text-sm text-gray-600">Lazy loading</p>
          </div>
        </div>
      </div>

      {/* Информация о CLS */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h4 className="font-semibold text-blue-900 mb-2">Важно для предотвращения CLS:</h4>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>• Всегда указывайте <code className="bg-blue-100 px-1 rounded">width</code> и <code className="bg-blue-100 px-1 rounded">height</code> для фиксированных размеров</li>
          <li>• Используйте <code className="bg-blue-100 px-1 rounded">fill</code> с контейнером фиксированных размеров для responsive изображений</li>
          <li>• Указывайте <code className="bg-blue-100 px-1 rounded">sizes</code> для оптимизации загрузки</li>
          <li>• Используйте <code className="bg-blue-100 px-1 rounded">priority</code> для изображений выше сгиба</li>
          <li>• Добавляйте <code className="bg-blue-100 px-1 rounded">placeholder</code> для лучшего UX</li>
        </ul>
      </div>
    </div>
  );
}
