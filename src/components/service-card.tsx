import { ServiceDTO } from '@/types/api';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import { getProxiedImageUrl } from '@/lib/image-utils';

interface ServiceCardProps {
  service: ServiceDTO;
  onClick?: (service: ServiceDTO) => void;
  className?: string;
}

export function ServiceCard({ service, onClick, className }: ServiceCardProps) {
  const handleClick = () => {
    onClick?.(service);
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('ru-RU', {
      style: 'currency',
      currency: 'RUB',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ru-RU', {
      day: 'numeric',
      month: 'short',
    });
  };

  const imageUrl = service.imageUrls && service.imageUrls.length > 0 
    ? getProxiedImageUrl(service.imageUrls[0])
    : '';

  return (
    <div
      className={cn(
        'group cursor-pointer bg-white rounded-lg shadow-sm hover:shadow-lg transition-all duration-200 overflow-hidden border border-gray-100',
        'hover:border-green-200 hover:scale-[1.02]',
        className
      )}
      onClick={handleClick}
    >
      {/* Service Image */}
      <div className="aspect-square bg-gray-100 overflow-hidden relative">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={service.title || 'Услуга'}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-200"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            priority={false}
            unoptimized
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
        {/* Title */}
        <h3 className="font-medium text-gray-900 line-clamp-2 group-hover:text-green-600 transition-colors overflow-hidden">
          {service.title || 'Без названия'}
        </h3>

        {/* Price */}
        <div className="text-xl font-bold text-gray-900">
          {formatPrice(service.price)}
        </div>

        {/* Description */}
        {service.description && (
          <div className="text-sm text-gray-600 line-clamp-2 overflow-hidden">
            {service.description}
          </div>
        )}

        {/* Seller Info */}
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center space-x-2">
            <span className="text-gray-600">{service.sellerName || 'Исполнитель'}</span>
            {service.isVerifiedSeller && (
              <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
            )}
            {service.isCompany && (
              <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                Компания
              </span>
            )}
          </div>
        </div>

        {/* Rating and Services Count */}
        <div className="flex items-center justify-between text-sm text-gray-500">
          <div className="flex items-center space-x-1">
            <span>★</span>
            <span>{service.rating.toFixed(1)}</span>
            <span>({service.servicesCount})</span>
          </div>
          <span>{formatDate(service.postedAt)}</span>
        </div>

        {/* Location */}
        {(service.city || service.address) && (
          <div className="text-sm text-gray-500 flex items-center space-x-1">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
            </svg>
            <span>{service.city || service.address}</span>
          </div>
        )}
      </div>
    </div>
  );
}
