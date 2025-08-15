'use client';

import { useMainPageData } from '@/hooks/useMainPageData';
import { LoadingSpinner } from '@/components/ui/loading-spinner';
import { ErrorMessage } from '@/components/ui/error-message';
import { CategoryCard } from '@/components/category-card';
import { ProductCard } from '@/components/product-card';
import { ServiceCard } from '@/components/service-card';
import { CategoryDTO, ProductDTO, ServiceDTO } from '@/types/api';

export function MainPage() {
  const { data, error, isLoading, refetch } = useMainPageData();

  const handleCategoryClick = (category: CategoryDTO) => {
    console.log('Category clicked:', category);
    // Здесь можно добавить навигацию к категории
  };

  const handleProductClick = (product: ProductDTO) => {
    console.log('Product clicked:', product);
    // Здесь можно добавить навигацию к товару
  };

  const handleServiceClick = (service: ServiceDTO) => {
    console.log('Service clicked:', service);
    // Здесь можно добавить навигацию к услуге
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <ErrorMessage message={error} onRetry={refetch} />
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-gray-500 text-lg">Данные не найдены</div>
          <button
            onClick={refetch}
            className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Обновить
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
              onClick={refetch}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Обновить
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Categories Section */}
        {data.categories && data.categories.length > 0 && (
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Категории</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {data.categories.map((category) => (
                <CategoryCard
                  key={category.id}
                  category={category}
                  onClick={handleCategoryClick}
                />
              ))}
            </div>
          </section>
        )}

        {/* Products Section */}
        {data.products && data.products.length > 0 && (
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Товары</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
              {data.products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onClick={handleProductClick}
                />
              ))}
            </div>
          </section>
        )}

        {/* Services Section */}
        {data.services && data.services.length > 0 && (
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Услуги</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
              {data.services.map((service) => (
                <ServiceCard
                  key={service.id}
                  service={service}
                  onClick={handleServiceClick}
                />
              ))}
            </div>
          </section>
        )}

        {/* Empty State */}
        {(!data.categories || data.categories.length === 0) &&
         (!data.products || data.products.length === 0) &&
         (!data.services || data.services.length === 0) && (
          <div className="text-center py-12">
            <div className="text-gray-500 text-lg mb-4">
              Пока нет данных для отображения
            </div>
            <button
              onClick={refetch}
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
