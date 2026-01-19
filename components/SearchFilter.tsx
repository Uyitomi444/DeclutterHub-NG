
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import { CATEGORIES, NIGERIAN_STATES } from '../constants';

const SearchFilter: React.FC = () => {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');
  const [state, setState] = useState('');
  const [condition, setCondition] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query) params.set('q', query);
    if (category) params.set('category', category);
    if (state) params.set('state', state);
    if (condition) params.set('condition', condition);
    if (minPrice) params.set('minPrice', minPrice);
    if (maxPrice) params.set('maxPrice', maxPrice);
    
    navigate(`/search?${params.toString()}`);
  }

  return (
    <div id="search" className="container mx-auto px-4 sm:px-6 lg:px-8">
      <form onSubmit={handleSearch} className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg -mt-16 sm:-mt-20 relative z-10 border border-gray-200 dark:border-gray-700">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
          <div className="md:col-span-3">
            <label htmlFor="search-keyword" className="block text-sm font-medium text-secondary-light dark:text-secondary-dark mb-1">
              What are you looking for?
            </label>
            <div className="relative">
               <input
                type="text"
                id="search-keyword"
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="e.g., 'iPhone 12'"
                className="w-full pl-4 pr-10 py-3 text-base rounded-md bg-gray-100 dark:bg-gray-700 text-primary-light dark:text-primary-dark border-transparent focus:ring-2 focus:ring-accent focus:border-transparent transition"
              />
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400"/>
            </div>
          </div>
          <div className="md:col-span-2">
            <label htmlFor="search-category" className="block text-sm font-medium text-secondary-light dark:text-secondary-dark mb-1">
              Category
            </label>
            <select id="search-category" value={category} onChange={e => setCategory(e.target.value)} className="w-full py-3 px-3 text-base rounded-md bg-gray-100 dark:bg-gray-700 border-transparent focus:ring-2 focus:ring-accent focus:border-transparent transition">
              <option value="">All Categories</option>
              {CATEGORIES.map(cat => <option key={cat.slug} value={cat.slug}>{cat.name}</option>)}
            </select>
          </div>
          <div className="md:col-span-2">
            <label htmlFor="search-state" className="block text-sm font-medium text-secondary-light dark:text-secondary-dark mb-1">
              State
            </label>
            <select id="search-state" value={state} onChange={e => setState(e.target.value)} className="w-full py-3 px-3 text-base rounded-md bg-gray-100 dark:bg-gray-700 border-transparent focus:ring-2 focus:ring-accent focus:border-transparent transition">
              <option value="">All States</option>
              {NIGERIAN_STATES.map(st => <option key={st} value={st}>{st}</option>)}
            </select>
          </div>
           <div className="md:col-span-2">
            <label htmlFor="search-condition" className="block text-sm font-medium text-secondary-light dark:text-secondary-dark mb-1">
              Condition
            </label>
            <select id="search-condition" value={condition} onChange={e => setCondition(e.target.value)} className="w-full py-3 px-3 text-base rounded-md bg-gray-100 dark:bg-gray-700 border-transparent focus:ring-2 focus:ring-accent focus:border-transparent transition">
              <option value="">Any</option>
              <option>New</option>
              <option>Fairly Used</option>
            </select>
          </div>
          <div className="md:col-span-1">
            <label htmlFor="min-price" className="block text-sm font-medium text-secondary-light dark:text-secondary-dark mb-1">
              Min Price
            </label>
            <input type="number" id="min-price" value={minPrice} onChange={e => setMinPrice(e.target.value)} placeholder="₦0" className="w-full py-3 px-3 text-base rounded-md bg-gray-100 dark:bg-gray-700 border-transparent focus:ring-2 focus:ring-accent focus:border-transparent"/>
          </div>
           <div className="md:col-span-1">
            <label htmlFor="max-price" className="block text-sm font-medium text-secondary-light dark:text-secondary-dark mb-1">
              Max Price
            </label>
            <input type="number" id="max-price" value={maxPrice} onChange={e => setMaxPrice(e.target.value)} placeholder="Any" className="w-full py-3 px-3 text-base rounded-md bg-gray-100 dark:bg-gray-700 border-transparent focus:ring-2 focus:ring-accent focus:border-transparent"/>
          </div>
          <div className="md:col-span-1">
            <button type="submit" className="w-full bg-accent text-primary-light font-bold py-3 px-6 rounded-md text-base hover:bg-accent-hover transition-colors">
              Filter
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default SearchFilter;
