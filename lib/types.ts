// lib/types.ts

export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string; // Đường dẫn URL (vd: set-qua-sinh-nhat)
  description: string;
  price: number;
  originalPrice?: number; // Giá gốc (để hiển thị giảm giá)
  rating: number;
  reviewCount: number;
  images: string[]; // Mảng ảnh, ảnh đầu tiên là ảnh đại diện
  categoryId: string;
  isFeatured?: boolean; // Có hiện ở trang chủ không
  inStock: boolean;
}