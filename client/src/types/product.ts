export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  stock: number;
  status: 'available' | 'on-hold';
  image?: string; // Base64 encoded image
  orders: number;
  createdAt: string;
}

export interface Order {
  id: string;
  productId: string;
  productName: string;
  timestamp: string;
}

export type ProductFormData = Omit<Product, 'id' | 'orders' | 'createdAt'>;
