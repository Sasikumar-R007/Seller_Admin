import { Product } from '@/types/product';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Edit, Trash2, ShoppingCart, Pause, Box } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onEdit: (product: Product) => void;
  onDelete: (id: string) => void;
  onPlaceOrder: (product: Product) => void;
}

export function ProductCard({ product, onEdit, onDelete, onPlaceOrder }: ProductCardProps) {
  const isAvailable = product.status === 'available';

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="relative">
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-48 object-cover"
          />
        ) : (
          <div className="w-full h-48 bg-slate-200 flex items-center justify-center">
            <Box className="w-12 h-12 text-slate-400" />
          </div>
        )}
        <div className="absolute top-3 right-3">
          <Badge
            variant={isAvailable ? "default" : "secondary"}
            className={
              isAvailable
                ? "bg-emerald-500 hover:bg-emerald-600 text-white"
                : "bg-amber-500 hover:bg-amber-600 text-white"
            }
          >
            {isAvailable ? 'Available' : 'On Hold'}
          </Badge>
        </div>
      </div>

      <div className="p-6">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-semibold text-slate-900 text-lg">{product.name}</h3>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onEdit(product)}
            className="text-slate-400 hover:text-slate-600"
          >
            <Edit className="w-4 h-4" />
          </Button>
        </div>

        <p className="text-slate-600 text-sm mb-3 line-clamp-2">{product.description}</p>

        <div className="flex items-center justify-between mb-3">
          <span className="text-2xl font-bold text-slate-900">${product.price.toFixed(2)}</span>
          <span className="text-sm text-slate-600 capitalize">{product.category}</span>
        </div>

        <div className="flex items-center justify-between mb-4">
          <span className="text-sm text-slate-600">
            Stock: <span className="font-medium">{product.stock}</span>
          </span>
          <span className="text-sm text-slate-600">
            Orders: <span className="font-medium text-blue-600">{product.orders}</span>
          </span>
        </div>

        <div className="flex gap-2">
          {isAvailable ? (
            <Button
              onClick={() => onPlaceOrder(product)}
              className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-white"
              size="sm"
            >
              <ShoppingCart className="w-4 h-4 mr-1" />
              Place Order
            </Button>
          ) : (
            <Button disabled className="flex-1 bg-slate-400 cursor-not-allowed" size="sm">
              <Pause className="w-4 h-4 mr-1" />
              Unavailable
            </Button>
          )}
          <Button
            variant="destructive"
            size="sm"
            onClick={() => onDelete(product.id)}
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
