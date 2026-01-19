
import React, { useState, useEffect, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { CATEGORIES } from '../constants';
import * as storage from '../services/storageService';
import ProductCard from '../components/ProductCard';
import ProductCardSkeleton from '../components/ProductCardSkeleton';
import { Product } from '../types';

const CategoryPage: React.FC = () => {
  const { categoryName } = useParams<{ categoryName: string }>();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const category = useMemo(() => {
    return CATEGORIES.find(c => c.slug === categoryName);
  }, [categoryName]);

  useEffect(() => {
    setLoading(true);
    // Simulate fetching data
    const timer = setTimeout(() => {
      const allProducts = storage.getProducts();
      const filteredProducts = allProducts.filter(p => p.category === categoryName);
      setProducts(filteredProducts);
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, [categoryName]);

  if (!category) {
    return (
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h1 className="text-3xl font-bold">Category not found</h1>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-serif font-bold text-primary-light dark:text-primary-dark">{category.name}</h1>
          <p className="mt-4 text-lg text-secondary-light dark:text-secondary-dark">
            Browse our collection of pre-loved {category.name.toLowerCase()}.
          </p>
        </div>
        
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 lg:gap-8">
            {Array.from({ length: 8 }).map((_, index) => <ProductCardSkeleton key={index} />)}
          </div>
        ) : products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 lg:gap-8">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-xl text-gray-500 dark:text-gray-400">No products found in this category yet.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CategoryPage;
