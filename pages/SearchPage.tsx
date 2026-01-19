
import React, { useState, useEffect, useContext } from 'react';
import { useSearchParams } from 'react-router-dom';
import * as storage from '../services/storageService';
import ProductCard from '../components/ProductCard';
import ProductCardSkeleton from '../components/ProductCardSkeleton';
import SearchFilter from '../components/SearchFilter';
import { Product } from '../types';
import { Bookmark } from 'lucide-react';
import { AuthContext } from '../contexts/AuthContext';
import SaveSearchModal from '../components/SaveSearchModal';
import { NotificationContext } from '../contexts/NotificationContext';

const SearchPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const [searchResults, setSearchResults] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const { user } = useContext(AuthContext);
  const { addNotification } = useContext(NotificationContext);
  const [isSaveModalOpen, setIsSaveModalOpen] = useState(false);

  const query = searchParams.get('q') || '';
  const state = searchParams.get('state') || '';
  const category = searchParams.get('category') || '';
  const condition = searchParams.get('condition') || '';
  const minPrice = searchParams.get('minPrice');
  const maxPrice = searchParams.get('maxPrice');
  const hasFilters = query || state || category || condition || minPrice || maxPrice;


  useEffect(() => {
    if (!hasFilters) {
      setSearchResults([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    // Simulate API call for search
    const timer = setTimeout(() => {
      const lowercasedQuery = query.toLowerCase();
      const allProducts = storage.getProducts();
      const results = allProducts.filter(product => {
        const matchesQuery = query ? 
          product.name.toLowerCase().includes(lowercasedQuery) ||
          product.description.toLowerCase().includes(lowercasedQuery)
          : true;
        
        const matchesState = state ? product.state === state : true;
        const matchesCategory = category ? product.category === category : true;
        const matchesCondition = condition ? product.condition === condition : true;
        const matchesMinPrice = minPrice ? product.price >= Number(minPrice) : true;
        const matchesMaxPrice = maxPrice ? product.price <= Number(maxPrice) : true;

        return matchesQuery && matchesState && matchesCategory && matchesCondition && matchesMinPrice && matchesMaxPrice;
      });
      setSearchResults(results);
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, [query, state, category, condition, minPrice, maxPrice, hasFilters]);

  const handleSaveSearch = (name: string) => {
    if (!user || !hasFilters) return;
    
    const params = {
        q: query || undefined,
        state: state || undefined,
        category: category || undefined,
        condition: condition || undefined,
        minPrice: minPrice || undefined,
        maxPrice: maxPrice || undefined,
    };

    storage.addSavedSearch({
        userId: user.id,
        name,
        params,
        lastChecked: new Date().toISOString(),
    });
    addNotification({ message: `Search "${name}" saved!`, type: 'success' });
    setIsSaveModalOpen(false);
  };

  return (
    <>
      <SaveSearchModal
        isOpen={isSaveModalOpen}
        onClose={() => setIsSaveModalOpen(false)}
        onSave={handleSaveSearch}
        currentQuery={query}
      />
      <div className="bg-white dark:bg-gray-900 min-h-[60vh]">
         <div className="py-12 bg-background-light dark:bg-background-dark">
           <SearchFilter />
        </div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="text-center mb-12">
            {hasFilters ? (
              <>
                <h1 className="text-4xl sm:text-5xl font-serif font-bold text-primary-light dark:text-primary-dark">
                  Search Results
                </h1>
                {!loading && (
                  <p className="mt-4 text-lg text-secondary-light dark:text-secondary-dark">
                    Found {searchResults.length} {searchResults.length === 1 ? 'item' : 'items'}.
                  </p>
                )}
                {user && !loading && hasFilters && (
                    <button
                        onClick={() => setIsSaveModalOpen(true)}
                        className="mt-4 inline-flex items-center bg-accent/10 text-accent font-bold py-2 px-4 rounded-md text-sm hover:bg-accent/20 transition-colors"
                    >
                        <Bookmark size={16} className="mr-2"/>
                        Save this Search
                    </button>
                )}
              </>
            ) : (
               <h1 className="text-4xl sm:text-5xl font-serif font-bold text-primary-light dark:text-primary-dark">
                  Search for an item
                </h1>
            )}
          </div>
          
          {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 lg:gap-8">
                  {Array.from({ length: 8 }).map((_, index) => <ProductCardSkeleton key={index} />)}
              </div>
          ) : hasFilters && searchResults.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 lg:gap-8">
              {searchResults.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : hasFilters && searchResults.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-xl text-gray-500 dark:text-gray-400">No products found matching your criteria.</p>
              <p className="mt-2 text-gray-500 dark:text-gray-400">Try adjusting your filters.</p>
            </div>
          ) : !hasFilters ? (
              <div className="text-center py-16">
                  <p className="text-xl text-gray-500 dark:text-gray-400">Use the filters above to find what you're looking for.</p>
              </div>
          ) : null}
        </div>
      </div>
    </>
  );
};

export default SearchPage;
