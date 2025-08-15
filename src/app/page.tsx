'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

interface MainPageData {
  categories?: Array<{
    id: string;
    name?: string;
    linkName?: string;
    svgData?: string[];
  }>;
  products?: Array<{
    id: string;
    title?: string;
    price: number;
    imageUrls?: string[];
    sellerName?: string;
    rating: number;
    salesCount: number;
    postedAt: string;
  }>;
  services?: Array<{
    id: string;
    title?: string;
    price: number;
    imageUrls?: string[];
    sellerName?: string;
    rating: number;
    servicesCount: number;
    postedAt: string;
  }>;
}

export default function Home() {
  const [data, setData] = useState<MainPageData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await fetch('https://test.pavlovdd.ru/api/MainPage');
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const result = await response.json();
      setData(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Произошла ошибка');
      console.error('Fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('ru-RU', {
      style: 'currency',
      currency: 'RUB',
      minimumFractionDigits: 0,
    }).format(price);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full border-2 border-gray-300 border-t-blue-600 w-12 h-12"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-500 text-lg font-medium mb-2">Произошла ошибка</div>
          <p className="text-gray-600 mb-4">{error}</p>
          <button
            onClick={fetchData}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Попробовать снова
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <h1 className="text-2xl font-bold text-gray-900">rSALE</h1>
            <button
              onClick={fetchData}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Обновить
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Categories Section */}
        {data?.categories && data.categories.length > 0 && (
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Категории</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {data.categories.map((category) => (
                <div
                  key={category.id}
                  className="bg-white rounded-lg shadow-sm p-4 border border-gray-100 hover:shadow-md transition-all"
                >
                  <div className="text-center">
                    <div className="font-medium text-gray-900">
                      {category.name || 'Без названия'}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Products Section */}
        {data?.products && data.products.length > 0 && (
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Товары</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
              {data.products.map((product) => (
                <div
                  key={product.id}
                  className="bg-white rounded-lg shadow-sm overflow-hidden border border-gray-100 hover:shadow-lg transition-all"
                >
                  {/* Product Image */}
                  <div className="aspect-square bg-gray-100 relative">
                    {product.imageUrls && product.imageUrls.length > 0 ? (
                      <Image
                        src={`/api/proxy-image?url=${encodeURIComponent(product.imageUrls[0])}`}
                        alt={product.title || 'Товар'}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-400">
                        <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
                        </svg>
                      </div>
                    )}
                  </div>

                  {/* Product Info */}
                  <div className="p-4 space-y-3">
                    <h3 className="font-medium text-gray-900 line-clamp-2">
                      {product.title || 'Без названия'}
                    </h3>
                    <div className="text-xl font-bold text-gray-900">
                      {formatPrice(product.price)}
                    </div>
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <span>{product.sellerName || 'Продавец'}</span>
                      <span>★ {product.rating.toFixed(1)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Services Section */}
        {data?.services && data.services.length > 0 && (
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Услуги</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
              {data.services.map((service) => (
                <div
                  key={service.id}
                  className="bg-white rounded-lg shadow-sm overflow-hidden border border-gray-100 hover:shadow-lg transition-all"
                >
                  {/* Service Image */}
                  <div className="aspect-square bg-gray-100 relative">
                    {service.imageUrls && service.imageUrls.length > 0 ? (
                      <Image
                        src={`/api/proxy-image?url=${encodeURIComponent(service.imageUrls[0])}`}
                        alt={service.title || 'Услуга'}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-400">
                        <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
                        </svg>
                      </div>
                    )}
                  </div>

                  {/* Service Info */}
                  <div className="p-4 space-y-3">
                    <h3 className="font-medium text-gray-900 line-clamp-2">
                      {service.title || 'Без названия'}
                    </h3>
                    <div className="text-xl font-bold text-gray-900">
                      {formatPrice(service.price)}
                    </div>
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <span>{service.sellerName || 'Исполнитель'}</span>
                      <span>★ {service.rating.toFixed(1)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Empty State */}
        {(!data?.categories || data.categories.length === 0) &&
         (!data?.products || data.products.length === 0) &&
         (!data?.services || data.services.length === 0) && (
          <div className="text-center py-12">
            <div className="text-gray-500 text-lg mb-4">
              Пока нет данных для отображения
            </div>
            <button
              onClick={fetchData}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Обновить
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
