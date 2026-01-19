import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';
import { NotificationContext } from '../contexts/NotificationContext';
import * as storage from '../services/storageService';
import ProductCard from '../components/ProductCard';
import ProductCardSkeleton from '../components/ProductCardSkeleton';
import { Product } from '../types';
import { Heart } from 'lucide-react';

const WishlistPage: React.FC = () => {
  const { user } = useContext(AuthContext);
  const { addNotification } = useContext(NotificationContext);
  const [wishlistProducts, setWishlistProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      setLoading(true);
      const timer = setTimeout(() => {
        const wishlistIds = storage.getWishlist(user.id);
        const allProducts = storage.getProducts();
        const products = allProducts.filter(p => wishlistIds.includes(p.id));
        setWishlistProducts(products);
        setLoading(false);
      }, 500);
      return () => clearTimeout(timer);
    } else {
      setLoading(false);
    }
  }, [user]);

  const handleRemoveFromWishlist = (productId: string) => {
    if (!user) return;
    
    // Remove from storage
    storage.removeFromWishlist(user.id, productId);

    // Update state to reflect change immediately
    setWishlistProducts(prevProducts => prevProducts.filter(p => p.id !== productId));
    
    // Show notification
    addNotification({
      message: 'Item removed from your wishlist.',
      type: 'success',
    });
  };

  return (
    <div className="bg-white dark:bg-gray-900 min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-serif font-bold text-primary-light dark:text-primary-dark">My Wishlist</h1>
          <p className="mt-4 text-lg text-secondary-light dark:text-secondary-dark">
            Your saved items for later.
          </p>
        </div>
        
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 lg:gap-8">
            {Array.from({ length: 4 }).map((_, index) => <ProductCardSkeleton key={index} />)}
          </div>
        ) : wishlistProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 lg:gap-8">
            {wishlistProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isWishlist={true}
                onRemove={handleRemoveFromWishlist}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <Heart className="mx-auto h-12 w-12 text-gray-400" />
            <p className="mt-4 text-xl text-gray-500 dark:text-gray-400">Your wishlist is empty.</p>
            <p className="mt-1 text-sm text-secondary-light dark:text-secondary-dark">Click the heart icon on a product to save it here.</p>
             <div className="mt-6">
                <Link
                    to="/marketplace"
                    className="inline-block bg-accent text-primary-light font-bold py-3 px-8 rounded-md text-lg hover:bg-accent-hover transition-transform transform hover:scale-105"
                >
                    Explore Marketplace
                </Link>
             </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default WishlistPage;
