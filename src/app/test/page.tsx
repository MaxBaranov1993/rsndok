'use client';

import Image from 'next/image';
import { PicsumImageExample } from '@/components/picsum-image-example';
import { PicsumImage, PicsumImageFill } from '@/components/picsum-image';

export default function TestPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Тестовая страница
          </h1>
          <p className="text-gray-600">
            Если вы видите эту страницу, значит Next.js работает корректно!
          </p>
        </div>
        
        {/* Добавляем примеры изображений с Picsum.photos */}
        <div className="mb-12">
          <PicsumImageExample />
        </div>
        
        {/* Примеры использования компонентов-утилит */}
        <div className="mb-12">
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Компоненты-утилиты для Picsum.photos</h2>
            
            <div className="space-y-8">
              {/* PicsumImage */}
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-4">PicsumImage (фиксированные размеры)</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <PicsumImage
                      width={300}
                      height={200}
                      alt="Пример 1"
                      className="rounded-lg shadow-md"
                      priority
                      random={1}
                    />
                    <p className="text-sm text-gray-600">300x200px, priority</p>
                  </div>
                  
                  <div className="space-y-2">
                    <PicsumImage
                      width={250}
                      height={250}
                      alt="Пример 2"
                      className="rounded-lg shadow-md"
                      random={2}
                      grayscale
                    />
                    <p className="text-sm text-gray-600">250x250px, grayscale</p>
                  </div>
                  
                  <div className="space-y-2">
                    <PicsumImage
                      width={400}
                      height={300}
                      alt="Пример 3"
                      className="rounded-lg shadow-md"
                      random={3}
                      quality={90}
                    />
                    <p className="text-sm text-gray-600">400x300px, high quality</p>
                  </div>
                </div>
              </div>
              
              {/* PicsumImageFill */}
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-4">PicsumImageFill (responsive)</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  <div className="space-y-2">
                    <PicsumImageFill
                      alt="Responsive квадрат"
                      aspectRatio="square"
                      className="rounded-lg shadow-md"
                      random={4}
                    />
                    <p className="text-sm text-gray-600">Квадрат (aspect-square)</p>
                  </div>
                  
                  <div className="space-y-2">
                    <PicsumImageFill
                      alt="Responsive видео"
                      aspectRatio="video"
                      className="rounded-lg shadow-md"
                      random={5}
                    />
                    <p className="text-sm text-gray-600">Видео (aspect-video)</p>
                  </div>
                  
                  <div className="space-y-2">
                    <PicsumImageFill
                      alt="Кастомная высота"
                      customHeight="200px"
                      className="rounded-lg shadow-md"
                      random={6}
                    />
                    <p className="text-sm text-gray-600">Кастомная высота (200px)</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="space-y-4 max-w-2xl mx-auto">
          <div className="p-4 bg-white rounded-lg shadow">
            <h2 className="text-lg font-semibold mb-2">Проверка стилей</h2>
            <div className="flex space-x-4">
              <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
                Синяя кнопка
              </button>
              <button className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700">
                Зеленая кнопка
              </button>
              <button className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700">
                Красная кнопка
              </button>
            </div>
          </div>
          
          <div className="p-4 bg-white rounded-lg shadow">
            <h2 className="text-lg font-semibold mb-2">Проверка API</h2>
            <button 
              onClick={async () => {
                try {
                  const response = await fetch('https://test.pavlovdd.ru/api/MainPage');
                  const data = await response.json();
                  console.log('API Response:', data);
                  alert('API работает! Проверьте консоль для деталей.');
                } catch (error) {
                  console.error('API Error:', error);
                  alert('Ошибка API: ' + (error instanceof Error ? error.message : 'Неизвестная ошибка'));
                }
              }}
              className="px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-700"
            >
              Тест API
            </button>
          </div>

          <div className="p-4 bg-white rounded-lg shadow">
            <h2 className="text-lg font-semibold mb-2">Проверка прокси</h2>
            <button 
              onClick={async () => {
                try {
                  const response = await fetch('/api/test-proxy?url=https://picsum.photos/200/200');
                  const data = await response.json();
                  console.log('Proxy Test Response:', data);
                  if (data.success) {
                    alert('Прокси работает! Проверьте консоль для деталей.');
                  } else {
                    alert('Ошибка прокси: ' + data.error);
                  }
                } catch (error) {
                  console.error('Proxy Test Error:', error);
                  alert('Ошибка теста прокси: ' + (error instanceof Error ? error.message : 'Неизвестная ошибка'));
                }
              }}
              className="px-4 py-2 bg-orange-600 text-white rounded hover:bg-orange-700"
            >
              Тест прокси
            </button>
          </div>

          <div className="p-4 bg-white rounded-lg shadow">
            <h2 className="text-lg font-semibold mb-2">Проверка изображений</h2>
            <div className="grid grid-cols-2 gap-4">
                             <div>
                 <h3 className="text-sm font-medium mb-2">Прямая загрузка</h3>
                 <Image 
                   src="https://picsum.photos/200/200?random=1" 
                   alt="Test 1"
                   width={200}
                   height={200}
                   className="w-full h-32 object-cover rounded"
                 />
               </div>
               <div>
                 <h3 className="text-sm font-medium mb-2">Через прокси</h3>
                 <Image 
                   src="/api/proxy-image?url=https%3A//picsum.photos/200/200%3Frandom%3D2" 
                   alt="Test 2"
                   width={200}
                   height={200}
                   className="w-full h-32 object-cover rounded"
                 />
               </div>
            </div>
            <div className="mt-4 text-sm text-gray-600">
              <p>Слева: прямая загрузка с picsum.photos</p>
              <p>Справа: загрузка через наш прокси</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
