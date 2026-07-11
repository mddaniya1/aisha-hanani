export interface Product {
  id: string;
  name: string;
  price: number; // Original price in PKR
  salePrice?: number; // Discounted price in PKR (optional)
  onSale: boolean;
  discountPercentage?: number;
  primaryImage: string;
  secondaryImage: string;
  fabric: string; // e.g., "Embroidered | Cambric", "Printed | Lawn"
  category: string; // e.g., "Ready to Wear", "Unstitched", "Sale"
  subCategory: string; // e.g., "Essentials", "Kurta", "2 Piece"
  productType: string; // e.g., "Kurta", "Pants", "Dupatta", "3 Piece"
  sizes: string[]; // e.g., ["XS", "S", "M", "L", "XL"]
  colors: { name: string; hex: string }[];
  description: string;
  composition: string; // e.g., "100% Cotton, intricate gold tilla embroidery"
  careInstructions: string[];
  inStock: boolean;
  isNew: boolean;
}

export interface CartItem {
  id: string; // unique cart item id (e.g. productId_size)
  product: Product;
  selectedSize: string;
  selectedColor: string;
  quantity: number;
}

export interface WishlistItem {
  product: Product;
}

export interface BlogItem {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  image: string;
  category: string;
}
