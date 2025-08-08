import { Product, Order } from '@/types/product';

const PRODUCTS_KEY = 'admin_dashboard_products';
const ORDERS_KEY = 'admin_dashboard_orders';

export const storageService = {
  // Products
  getProducts: (): Product[] => {
    try {
      const data = sessionStorage.getItem(PRODUCTS_KEY);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  },

  saveProducts: (products: Product[]): void => {
    sessionStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
  },

  // Orders
  getOrders: (): Order[] => {
    try {
      const data = sessionStorage.getItem(ORDERS_KEY);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  },

  saveOrders: (orders: Order[]): void => {
    sessionStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
  },

  // Clear all data
  clearAll: (): void => {
    sessionStorage.removeItem(PRODUCTS_KEY);
    sessionStorage.removeItem(ORDERS_KEY);
  }
};
