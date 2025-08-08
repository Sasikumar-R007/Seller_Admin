import { useState, useEffect } from 'react';
import { Order } from '@/types/product';
import { storageService } from '@/lib/storage';

export function useOrders() {
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    const loadOrders = () => {
      const storedOrders = storageService.getOrders();
      setOrders(storedOrders);
    };
    loadOrders();
  }, []);

  const addOrder = (productId: string, productName: string): void => {
    const newOrder: Order = {
      id: crypto.randomUUID(),
      productId,
      productName,
      timestamp: new Date().toISOString(),
    };

    const updatedOrders = [...orders, newOrder];
    setOrders(updatedOrders);
    storageService.saveOrders(updatedOrders);
  };

  const getRecentOrders = (limit = 10): Order[] => {
    return orders
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
      .slice(0, limit);
  };

  const getOrderCountForProduct = (productId: string): number => {
    return orders.filter(order => order.productId === productId).length;
  };

  return {
    orders,
    addOrder,
    getRecentOrders,
    getOrderCountForProduct,
  };
}
