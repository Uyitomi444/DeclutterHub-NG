
import React, { useContext } from 'react';
import { X, Shield, Users } from 'lucide-react';
import { NotificationContext } from '../contexts/NotificationContext';
import { Product } from '../types';

interface InspectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: Product;
}

const InspectionModal: React.FC<InspectionModalProps> = ({ isOpen, onClose, product }) => {
  const { addNotification } = useContext(NotificationContext);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addNotification({ message: 'Inspection request sent to the seller!', type: 'success' });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[70] bg-black bg-opacity-60 flex items-center justify-center p-4" onClick={onClose}>
      <div 
        className="bg-white dark:bg-gray-800 rounded-lg shadow-xl w-full max-w-lg p-6 sm:p-8 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
          <X size={24} />
        </button>
        <h2 className="text-2xl font-serif font-bold text-primary-light dark:text-primary-dark mb-4">Schedule Inspection</h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="date" className="block text-sm font-medium">Preferred Date</label>
            <input type="date" id="date" required className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md" />
          </div>
          <div>
            <label htmlFor="time" className="block text-sm font-medium">Preferred Time</label>
            <input type="time" id="time" required className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md" />
          </div>
           <div>
            <label htmlFor="location" className="block text-sm font-medium">Meeting Location</label>
            <input type="text" id="location" value={product.state} disabled className="mt-1 block w-full px-3 py-2 bg-gray-100 dark:bg-gray-600 border border-gray-300 dark:border-gray-600 rounded-md cursor-not-allowed" />
            <p className="text-xs text-gray-500 mt-1">Location is pre-filled based on the seller's state. Agree on a specific public place in your chat.</p>
          </div>

          <div className="!mt-6 p-4 rounded-lg bg-yellow-50 dark:bg-yellow-900/50 border border-yellow-200 dark:border-yellow-800">
            <h3 className="font-semibold text-yellow-800 dark:text-yellow-200 flex items-center gap-2"><Shield size={18} /> Safety First!</h3>
            <ul className="list-disc pl-5 mt-2 text-sm text-yellow-700 dark:text-yellow-300 space-y-1">
                <li>Always meet in a well-lit, public place.</li>
                <li>Verify the product condition before making any payment.</li>
                <li>DeclutterHub will never ask for your password or payment details in chat.</li>
            </ul>
          </div>
          
          <div className="pt-2">
            <button type="submit" className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-lg font-medium text-primary-light bg-accent hover:bg-accent-hover">
              Request Inspection
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default InspectionModal;
