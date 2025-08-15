// API Types based on DTO schemas

export interface CategoryDTO {
  id: string; // UUID
  name?: string;
  linkName?: string;
  svgData?: string[];
}

export interface ProductDTO {
  id: string; // UUID
  category: CategoryDTO;
  title?: string;
  description?: string;
  price: number; // double
  condition?: string;
  imageUrls?: string[];
  sellerName?: string;
  isVerifiedSeller: boolean;
  isCompany: boolean;
  rating: number; // float
  salesCount: number; // int32
  city?: string;
  address?: string;
  viewsCount: number; // int32
  postedAt: string; // date-time
}

export interface ServiceDTO {
  id: string; // UUID
  category: CategoryDTO;
  title?: string;
  description?: string;
  price: number; // double
  imageUrls?: string[];
  sellerName?: string;
  isVerifiedSeller: boolean;
  isCompany: boolean;
  rating: number; // float
  servicesCount: number; // int32
  city?: string;
  address?: string;
  viewsCount: number; // int32
  postedAt: string; // date-time
}

export interface MainPageDTO {
  categories?: CategoryDTO[];
  products?: ProductDTO[];
  services?: ServiceDTO[];
}

export interface AddNewProductDTO {
  categoryId: string; // UUID
  title: string;
  description?: string;
  price: number; // double
  condition?: string;
  imageUrls?: string[];
  sellerName?: string;
  city?: string;
  address?: string;
}

// API Response wrapper for error handling
export interface ApiResponse<T> {
  data: T | null;
  error: string | null;
  isLoading: boolean;
}
