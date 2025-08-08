import { useState, useEffect } from 'react';
import { Product, ProductFormData } from '@/types/product';
import { storageService } from '@/lib/storage';

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProducts = () => {
      const storedProducts = storageService.getProducts();
      setProducts(storedProducts);
      setLoading(false);
    };
    loadProducts();
  }, []);

  const addProduct = (productData: ProductFormData): Product => {
    const newProduct: Product = {
      ...productData,
      id: crypto.randomUUID(),
      orders: 0,
      createdAt: new Date().toISOString(),
    };

    const updatedProducts = [...products, newProduct];
    setProducts(updatedProducts);
    storageService.saveProducts(updatedProducts);
    return newProduct;
  };

  const updateProduct = (id: string, productData: ProductFormData): void => {
    const updatedProducts = products.map(product =>
      product.id === id
        ? { ...product, ...productData }
        : product
    );
    setProducts(updatedProducts);
    storageService.saveProducts(updatedProducts);
  };

  const deleteProduct = (id: string): void => {
    const updatedProducts = products.filter(product => product.id !== id);
    setProducts(updatedProducts);
    storageService.saveProducts(updatedProducts);
  };

  const incrementProductOrders = (id: string): void => {
    const updatedProducts = products.map(product =>
      product.id === id
        ? { ...product, orders: product.orders + 1 }
        : product
    );
    setProducts(updatedProducts);
    storageService.saveProducts(updatedProducts);
  };

  return {
    products,
    loading,
    addProduct,
    updateProduct,
    deleteProduct,
    incrementProductOrders,
  };
}
