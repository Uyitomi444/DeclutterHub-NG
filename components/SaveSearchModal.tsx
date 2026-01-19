
import React, { useState, useEffect } from 'react';
import { X, Bookmark } from 'lucide-react';

interface SaveSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (name: string) => void;
  currentQuery?: string;
}

const SaveSearchModal: React.FC<SaveSearchModalProps> = ({ isOpen, onClose, onSave, currentQuery }) => {
  const [name, setName] = useState('');

  useEffect(() => {
    // Pre-fill with the search query if available
    if (isOpen) {
        setName(currentQuery || '');
    }
  }, [isOpen, currentQuery]);

  if (!isOpen) return null;

  const handleSave = () => {
    if (name.trim()) {
      onSave(name.trim());
    }
  };

  return (
    <div className="fixed inset-0 z-[70] bg-black bg-opacity-60 flex items-center justify-center p-4" onClick={onClose}>
      <div 
        className="bg-white dark:bg-gray-800 rounded-lg shadow-xl w-full max-w-md p-6 sm:p-8 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
          <X size={24} />
        </button>
        <div className="flex items-center gap-3 mb-4">
            <Bookmark className="h-8 w-8 text-accent" />
            <h2 className="text-2xl font-serif font-bold text-primary-light dark:text-primary-dark">Save Your Search</h2>
        </div>
        <p className="text-sm text-secondary-light dark:text-secondary-dark mb-6">
            Get notified about new items that match your criteria. Give this search a name to remember it.
        </p>
        <div className="space-y-4">
            <div>
                <label htmlFor="search-name" className="block text-sm font-medium">Search Name</label>
                <input
                    type="text"
                    id="search-name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g., 'Vintage Sofas in Lagos'"
                    className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-accent focus:border-accent"
                />
            </div>
            <div className="pt-4 flex justify-end gap-3">
                <button type="button" onClick={onClose} className="py-2 px-4 border rounded-md">Cancel</button>
                <button
                    onClick={handleSave}
                    disabled={!name.trim()}
                    className="flex items-center gap-2 py-2 px-4 bg-accent text-primary-light rounded-md hover:bg-accent-hover disabled:bg-gray-400"
                >
                    <Bookmark size={16}/> Save Search
                </button>
            </div>
        </div>
      </div>
    </div>
  );
};

export default SaveSearchModal;
