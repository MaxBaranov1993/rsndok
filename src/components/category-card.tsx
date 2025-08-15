import { CategoryDTO } from '@/types/api';
import { cn } from '@/lib/utils';

interface CategoryCardProps {
  category: CategoryDTO;
  onClick?: (category: CategoryDTO) => void;
  className?: string;
}

export function CategoryCard({ category, onClick, className }: CategoryCardProps) {
  const handleClick = () => {
    onClick?.(category);
  };

  return (
    <div
      className={cn(
        'group cursor-pointer bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-200 p-4 border border-gray-100',
        'hover:border-blue-200 hover:scale-105',
        className
      )}
      onClick={handleClick}
    >
      <div className="flex flex-col items-center text-center space-y-3">
        {/* SVG Icon */}
        {category.svgData && category.svgData.length > 0 && (
          <div className="w-12 h-12 flex items-center justify-center">
            <div
              className="w-full h-full"
              dangerouslySetInnerHTML={{ __html: category.svgData[0] }}
            />
          </div>
        )}
        
        {/* Category Name */}
        <div className="font-medium text-gray-900 group-hover:text-blue-600 transition-colors">
          {category.name || 'Без названия'}
        </div>
        
        {/* Link Name (if different from name) */}
        {category.linkName && category.linkName !== category.name && (
          <div className="text-sm text-gray-500">
            {category.linkName}
          </div>
        )}
      </div>
    </div>
  );
}
