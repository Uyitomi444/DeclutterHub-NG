import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../types';
import { MapPin, XCircle } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onRemove?: (productId: string) => void;
  isWishlist?: boolean;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onRemove, isWishlist = false }) => {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
    }).format(price);
  };
  
  const handleRemoveClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (onRemove) {
      onRemove(product.id);
    }
  };

  return (
    <div className="group relative border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 bg-white dark:bg-gray-800 flex flex-col">
      {isWishlist && onRemove && (
        <button
          onClick={handleRemoveClick}
          aria-label="Remove from wishlist"
          className="absolute top-2 right-2 z-20 p-1 bg-white/80 dark:bg-black/80 rounded-full text-red-500 hover:text-red-700 hover:scale-110 transition-transform"
        >
          <XCircle size={24} />
        </button>
      )}
      <Link to={`/product/${product.id}`} className="block">
        <div className="w-full h-48 sm:h-64 overflow-hidden">
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            loading="lazy"
          />
        </div>
        <div className="p-4 flex-grow flex flex-col">
          <h3 className="text-lg font-semibold text-primary-light dark:text-primary-dark truncate flex-grow">
            {product.name}
          </h3>
          <div className="flex justify-between items-center mt-2">
            <p className="text-sm text-secondary-light dark:text-secondary-dark capitalize">{product.category}</p>
            <div className="flex items-center text-xs text-secondary-light dark:text-secondary-dark">
                <MapPin size={12} className="mr-1" />
                <span>{product.state}</span>
            </div>
          </div>
          <p className="mt-3 text-xl font-bold text-primary-light dark:text-primary-dark">
            {formatPrice(product.price)}
          </p>
        </div>
      </Link>
    </div>
  );
};

export default ProductCard;
