// lib/mock-data.ts
import { Category, Product } from "./types";

export const categories: Category[] = [
  { id: "cat_love", name: "Tình Yêu", slug: "tinh-yeu" },
  { id: "cat_birthday", name: "Sinh Nhật", slug: "sinh-nhat" },
  { id: "cat_mom", name: "Tặng Mẹ", slug: "tang-me" },
  { id: "cat_self", name: "Tự Thưởng", slug: "tu-thuong" },
  { id: "cat_corp", name: "Doanh Nghiệp", slug: "doanh-nghiep" },
];

// 1. Danh sách sản phẩm mẫu (có ảnh thật)
const manualProducts: Product[] = [
  {
    id: "1",
    name: "Set Yêu Thương: Only You",
    slug: "set-yeu-thuong-only-you",
    description: "Bộ quà tặng lãng mạn với hoa hồng sáp thơm vĩnh cửu và socola Bỉ cao cấp.",
    price: 599000,
    originalPrice: 750000,
    rating: 5,
    reviewCount: 128,
    images: ["/romantic-gift-set-with-flowers-chocolate-and-card-.jpg"],
    categoryId: "cat_love",
    isFeatured: true,
    inStock: true,
  },
  {
    id: "2",
    name: "Party Box: Tuổi Mới Rực Rỡ",
    slug: "party-box-tuoi-moi-ruc-ro",
    description: "Set bong bóng, nến thơm và bánh cookie decor sinh nhật.",
    price: 450000,
    rating: 4.9,
    reviewCount: 89,
    images: ["/birthday-celebration-gift-set-with-balloons-and-ca.jpg"],
    categoryId: "cat_birthday",
    isFeatured: true,
    inStock: true,
  },
  {
    id: "3",
    name: "Set Tri Ân: Sức Khỏe Vàng",
    slug: "set-tri-an-suc-khoe-vang",
    description: "Trà thảo mộc, mật ong rừng và khăn lụa cao cấp dành tặng người lớn tuổi.",
    price: 1200000,
    originalPrice: 1500000,
    rating: 5,
    reviewCount: 210,
    images: ["/elegant-appreciation-gift-set-with-premium-items-p.jpg"],
    categoryId: "cat_mom",
    isFeatured: true,
    inStock: true,
  },
  {
    id: "4",
    name: "Chill Box: Relax & Spa",
    slug: "chill-box-relax-spa",
    description: "Nến thơm, muối tắm, bịt mắt ngủ lụa tơ tằm giúp thư giãn sau giờ làm.",
    price: 680000,
    rating: 4.7,
    reviewCount: 56,
    images: ["/self-care-gift-set-spa-items-candles-luxury-purple.jpg"],
    categoryId: "cat_self",
    isFeatured: true,
    inStock: true,
  },
];

// 2. Hàm sinh dữ liệu giả (Fake Generator) để có nhiều hàng
const generateProducts = (count: number): Product[] => {
  const generated: Product[] = [];
  const images = [
    "/romantic-gift-set-with-flowers-chocolate-and-card-.jpg",
    "/birthday-celebration-gift-set-with-balloons-and-ca.jpg",
    "/elegant-appreciation-gift-set-with-premium-items-p.jpg",
    "/self-care-gift-set-spa-items-candles-luxury-purple.jpg",
    "/elegant-luxury-gift-box-with-ribbon-and-flowers--p.jpg"
  ];

  for (let i = 1; i <= count; i++) {
    const randomCat = categories[Math.floor(Math.random() * categories.length)];
    const randomImg = images[Math.floor(Math.random() * images.length)];
    const randomPrice = Math.floor(Math.random() * (200 - 20) + 20) * 10000; // Giá từ 200k - 2tr

    generated.push({
      id: `gen_${i}`,
      name: `${randomCat.name} Box - Phiên bản ${i}`,
      slug: `set-qua-${randomCat.slug}-${i}`,
      description: `Món quà tuyệt vời thuộc bộ sưu tập ${randomCat.name}. Được thiết kế riêng cho năm 2025.`,
      price: randomPrice,
      originalPrice: Math.random() > 0.5 ? randomPrice * 1.2 : undefined, // 50% cơ hội có giảm giá
      rating: Number((Math.random() * (5 - 4) + 4).toFixed(1)), // Rating từ 4.0 - 5.0
      reviewCount: Math.floor(Math.random() * 100),
      images: [randomImg],
      categoryId: randomCat.id,
      isFeatured: Math.random() > 0.8,
      inStock: true,
    });
  }
  return generated;
};

// 3. Xuất ra danh sách tổng hợp (4 cái thật + 46 cái giả = 50 cái)
export const products: Product[] = [...manualProducts, ...generateProducts(46)];