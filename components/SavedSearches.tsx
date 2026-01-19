
import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import * as storage from '../services/storageService';
import { AuthContext } from '../contexts/AuthContext';
import { SavedSearch } from '../types';
import { Bookmark, Search, Trash2 } from 'lucide-react';
import { NotificationContext } from '../contexts/NotificationContext';

const SavedSearches: React.FC = () => {
  const { user } = useContext(AuthContext);
  const { addNotification } = useContext(NotificationContext);
  const [savedSearches, setSavedSearches] = useState<SavedSearch[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      setSavedSearches(storage.getSavedSearches(user.id));
    }
  }, [user]);

  const handleDelete = (searchId: string, searchName: string) => {
    if (user) {
      storage.deleteSavedSearch(user.id, searchId);
      setSavedSearches(prev => prev.filter(s => s.id !== searchId));
      addNotification({ message: `Search "${searchName}" deleted.`, type: 'info' });
    }
  };

  const handleRunSearch = (search: SavedSearch) => {
    const params = new URLSearchParams();
    Object.entries(search.params).forEach(([key, value]) => {
      if (value) params.set(key, value);
    });
    navigate(`/search?${params.toString()}`);
  };

  const renderFilters = (params: SavedSearch['params']) => {
    const filters = [];
    if (params.q) filters.push(`Query: "${params.q}"`);
    if (params.category) filters.push(`Category: ${params.category.replace('-', ' ')}`);
    if (params.state) filters.push(`State: ${params.state}`);
    if (params.condition) filters.push(`Condition: ${params.condition}`);
    if (params.minPrice) filters.push(`Min Price: ₦${params.minPrice}`);
    if (params.maxPrice) filters.push(`Max Price: ₦${params.maxPrice}`);
    return filters.length > 0 ? filters.join(' • ') : 'No specific filters';
  };

  return (
    <div className="space-y-4">
      <h3 className="text-xl font-semibold text-primary-light dark:text-primary-dark">My Saved Searches</h3>
      {savedSearches.length > 0 ? (
        savedSearches.map(search => (
          <div key={search.id} className="p-4 bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div className="flex-grow">
                <p className="font-bold text-lg text-primary-light dark:text-primary-dark">{search.name}</p>
                <p className="text-xs text-secondary-light dark:text-secondary-dark mt-1 truncate">{renderFilters(search.params)}</p>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <button
                  onClick={() => handleRunSearch(search)}
                  className="flex items-center gap-1.5 text-sm py-2 px-3 rounded-md bg-accent/20 text-accent font-semibold hover:bg-accent/30 transition-colors"
                >
                  <Search size={14} /> Run Search
                </button>
                 <button
                  onClick={() => handleDelete(search.id, search.name)}
                  className="p-2 rounded-md text-red-500 hover:bg-red-100 dark:hover:bg-red-900/50 transition-colors"
                  aria-label="Delete search"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          </div>
        ))
      ) : (
        <div className="text-center py-16 border-2 border-dashed rounded-lg">
            <Bookmark className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-xl font-medium text-primary-light dark:text-primary-dark">No Saved Searches Yet</h3>
            <p className="mt-1 text-sm text-secondary-light dark:text-secondary-dark">When you save a search, it will appear here.</p>
        </div>
      )}
    </div>
  );
};

export default SavedSearches;
