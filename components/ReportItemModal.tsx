
import React, { useState, useContext } from 'react';
import { X } from 'lucide-react';
import { Product, ItemReport } from '../types';
import { AuthContext } from '../contexts/AuthContext';
import { NotificationContext } from '../contexts/NotificationContext';
import * as storage from '../services/storageService';

interface ReportItemModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: Product;
}

const ReportItemModal: React.FC<ReportItemModalProps> = ({ isOpen, onClose, product }) => {
  const { user } = useContext(AuthContext);
  const { addNotification } = useContext(NotificationContext);
  const [reason, setReason] = useState<'Prohibited Item' | 'Scam / Fraud' | 'Inaccurate Description' | 'Sold Elsewhere' | 'Other'>('Inaccurate Description');
  const [comments, setComments] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      addNotification({ message: 'You must be logged in to report an item.', type: 'error' });
      return;
    }
    storage.addReport({
      productId: product.id,
      productName: product.name,
      reporterId: user.id,
      reason,
      comments,
    });
    addNotification({ message: 'Report submitted. Our team will review it shortly.', type: 'success' });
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
        <h2 className="text-2xl font-serif font-bold text-primary-light dark:text-primary-dark mb-4">Report Item: {product.name}</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="reason" className="block text-sm font-medium">Reason</label>
            <select id="reason" value={reason} onChange={e => setReason(e.target.value as any)} className="mt-1 block w-full pl-3 pr-10 py-2 text-base bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 rounded-md">
              <option>Inaccurate Description</option>
              <option>Prohibited Item</option>
              <option>Scam / Fraud</option>
              <option>Sold Elsewhere</option>
              <option>Other</option>
            </select>
          </div>
          <div>
            <label htmlFor="comments" className="block text-sm font-medium">Additional Comments (Optional)</label>
            <textarea id="comments" rows={4} value={comments} onChange={e => setComments(e.target.value)} placeholder="Provide more details..." className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md"></textarea>
          </div>
          <div className="pt-4 flex justify-end gap-3">
            <button type="button" onClick={onClose} className="py-2 px-4 border rounded-md">Cancel</button>
            <button type="submit" className="py-2 px-6 bg-red-600 text-white rounded-md hover:bg-red-700">Submit Report</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ReportItemModal;
