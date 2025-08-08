import { useProducts } from '@/hooks/use-products';
import { useOrders } from '@/hooks/use-orders';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Box, ShoppingCart, CheckCircle, PauseCircle } from 'lucide-react';

export default function Dashboard() {
  const { products } = useProducts();
  const { orders, getRecentOrders } = useOrders();

  const totalProducts = products.length;
  const totalOrders = orders.length;
  const availableProducts = products.filter(p => p.status === 'available').length;
  const onHoldProducts = products.filter(p => p.status === 'on-hold').length;
  const recentOrders = getRecentOrders(3);

  const statsCards = [
    {
      title: 'Total Products',
      value: totalProducts.toString(),
      icon: Box,
      iconColor: 'text-blue-500',
      bgColor: 'bg-blue-50',
    },
    {
      title: 'Total Orders',
      value: totalOrders.toString(),
      icon: ShoppingCart,
      iconColor: 'text-emerald-500',
      bgColor: 'bg-emerald-50',
    },
    {
      title: 'Available Products',
      value: availableProducts.toString(),
      icon: CheckCircle,
      iconColor: 'text-emerald-500',
      bgColor: 'bg-emerald-50',
    },
    {
      title: 'On Hold',
      value: onHoldProducts.toString(),
      icon: PauseCircle,
      iconColor: 'text-amber-500',
      bgColor: 'bg-amber-50',
    },
  ];

  return (
    <div className="p-8">
      {/* Page Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-slate-900">Dashboard Overview</h2>
        <p className="text-slate-600 mt-2">Monitor your product performance and order activities</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statsCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-600 text-sm">{stat.title}</p>
                    <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
                  </div>
                  <div className={`w-12 h-12 ${stat.bgColor} rounded-lg flex items-center justify-center`}>
                    <Icon className={`${stat.iconColor} w-6 h-6`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Recent Orders Section */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Recent Order Activity</CardTitle>
        </CardHeader>
        <CardContent>
          {recentOrders.length === 0 ? (
            <div className="text-center py-8 text-slate-500">
              <ShoppingCart className="w-12 h-12 mx-auto mb-4 text-slate-300" />
              <p>No orders yet. Orders will appear here when customers place them.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {recentOrders.map((order) => {
                const product = products.find(p => p.id === order.productId);
                return (
                  <div key={order.id} className="flex items-center justify-between py-4 border-b border-slate-100 last:border-b-0">
                    <div className="flex items-center space-x-4">
                      {product?.image ? (
                        <img
                          src={product.image}
                          alt={order.productName}
                          className="w-12 h-12 rounded-lg object-cover"
                        />
                      ) : (
                        <div className="w-12 h-12 bg-slate-200 rounded-lg flex items-center justify-center">
                          <Box className="w-6 h-6 text-slate-400" />
                        </div>
                      )}
                      <div>
                        <p className="font-medium text-slate-900">{order.productName}</p>
                        <p className="text-sm text-slate-600 capitalize">
                          {product?.category || 'Unknown'}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-slate-900">1 order</p>
                      <p className="text-sm text-slate-600">
                        {new Date(order.timestamp).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
