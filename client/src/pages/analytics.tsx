import { useProducts } from '@/hooks/use-products';
import { useOrders } from '@/hooks/use-orders';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, TriangleAlert, XCircle, TrendingUp } from 'lucide-react';

export default function Analytics() {
  const { products } = useProducts();
  const { orders } = useOrders();

  // Calculate analytics
  const topProducts = products
    .filter(p => p.orders > 0)
    .sort((a, b) => b.orders - a.orders)
    .slice(0, 5);

  const categoryStats = products.reduce((acc, product) => {
    if (!acc[product.category]) {
      acc[product.category] = { total: 0, orders: 0 };
    }
    acc[product.category].total += 1;
    acc[product.category].orders += product.orders;
    return acc;
  }, {} as Record<string, { total: number; orders: number }>);

  const totalOrders = orders.length;
  const maxCategoryOrders = Math.max(...Object.values(categoryStats).map(stat => stat.orders), 1);

  // Inventory status
  const inStock = products.filter(p => p.stock > 5 && p.status === 'available').length;
  const lowStock = products.filter(p => p.stock <= 5 && p.stock > 0 && p.status === 'available').length;
  const outOfStock = products.filter(p => p.stock === 0 || p.status === 'on-hold').length;

  return (
    <div className="p-8">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-slate-900">Analytics</h2>
        <p className="text-slate-600 mt-2">Analyze your product performance and sales trends</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Top Selling Products */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center">
              <TrendingUp className="w-5 h-5 mr-2" />
              Top Selling Products
            </CardTitle>
          </CardHeader>
          <CardContent>
            {topProducts.length === 0 ? (
              <div className="text-center py-6 text-slate-500">
                <p>No orders yet. Top selling products will appear here.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {topProducts.map((product, index) => (
                  <div key={product.id} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className={`w-2 h-2 rounded-full ${
                        index === 0 ? 'bg-blue-500' : 
                        index === 1 ? 'bg-emerald-500' : 
                        'bg-amber-500'
                      }`}></div>
                      <span className="text-slate-700">{product.name}</span>
                    </div>
                    <span className="font-medium text-slate-900">{product.orders} orders</span>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Category Performance */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Category Performance</CardTitle>
          </CardHeader>
          <CardContent>
            {Object.keys(categoryStats).length === 0 ? (
              <div className="text-center py-6 text-slate-500">
                <p>Add products to see category performance.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {Object.entries(categoryStats).map(([category, stats]) => {
                  const percentage = totalOrders > 0 ? Math.round((stats.orders / totalOrders) * 100) : 0;
                  return (
                    <div key={category} className="flex items-center justify-between">
                      <span className="text-slate-700 capitalize">{category.replace('-', ' & ')}</span>
                      <div className="flex items-center space-x-2">
                        <div className="w-24 bg-slate-200 rounded-full h-2">
                          <div 
                            className="bg-blue-500 h-2 rounded-full" 
                            style={{ width: `${(stats.orders / maxCategoryOrders) * 100}%` }}
                          ></div>
                        </div>
                        <span className="text-sm font-medium text-slate-900 w-10">{percentage}%</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Inventory Status */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Inventory Status</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-4">
              <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-3">
                <CheckCircle className="text-emerald-500 w-8 h-8" />
              </div>
              <h4 className="font-semibold text-slate-900 mb-1">In Stock</h4>
              <p className="text-2xl font-bold text-emerald-500">{inStock}</p>
              <p className="text-sm text-slate-600">Products</p>
            </div>

            <div className="text-center p-4">
              <div className="w-16 h-16 bg-amber-50 rounded-full flex items-center justify-center mx-auto mb-3">
                <TriangleAlert className="text-amber-500 w-8 h-8" />
              </div>
              <h4 className="font-semibold text-slate-900 mb-1">Low Stock</h4>
              <p className="text-2xl font-bold text-amber-500">{lowStock}</p>
              <p className="text-sm text-slate-600">Products</p>
            </div>

            <div className="text-center p-4">
              <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-3">
                <XCircle className="text-red-500 w-8 h-8" />
              </div>
              <h4 className="font-semibold text-slate-900 mb-1">Out of Stock</h4>
              <p className="text-2xl font-bold text-red-500">{outOfStock}</p>
              <p className="text-sm text-slate-600">Products</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
