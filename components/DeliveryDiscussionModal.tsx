
import React, { useState } from 'react';
import { X, Shield, MessageSquare } from 'lucide-react';

interface DeliveryDiscussionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAgree: () => void;
}

const DeliveryDiscussionModal: React.FC<DeliveryDiscussionModalProps> = ({ isOpen, onClose, onAgree }) => {
  const [isChecked, setIsChecked] = useState(false);

  if (!isOpen) return null;

  const handleContinue = () => {
    if (isChecked) {
      onAgree();
    }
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
        <h2 className="text-2xl font-serif font-bold text-primary-light dark:text-primary-dark mb-4">Delivery & Pickup Agreement</h2>
        <div className="prose prose-sm dark:prose-invert max-h-[50vh] overflow-y-auto pr-4">
            <p className="font-semibold">Before you contact the seller, please understand how delivery works on DeclutterHub NG.</p>
            <ul>
                <li><strong>Direct Arrangement:</strong> All delivery, pickup, or meet-up logistics are to be discussed and agreed upon directly between you (the buyer) and the seller.</li>
                <li><strong>Platform Role:</strong> DeclutterHub NG facilitates the connection but is not involved in the physical exchange of items.</li>
                <li><strong>Safety First:</strong> We strongly recommend meeting in a safe, public place and inspecting the item before finalizing the exchange.</li>
            </ul>
        </div>
        <div className="mt-6 space-y-4">
            <div className="flex items-start">
                <input
                    id="delivery-agreement-checkbox"
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => setIsChecked(!isChecked)}
                    className="h-4 w-4 text-accent bg-gray-100 border-gray-300 rounded focus:ring-accent mt-1"
                />
                <label htmlFor="delivery-agreement-checkbox" className="ml-3 block text-sm text-primary-light dark:text-primary-dark">
                    I understand that delivery arrangements are made directly between the buyer and seller.
                </label>
            </div>
            <button
                onClick={handleContinue}
                disabled={!isChecked}
                className="w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-md shadow-sm text-lg font-medium text-primary-light bg-accent hover:bg-accent-hover disabled:bg-gray-400 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-500"
            >
                <MessageSquare className="mr-2 h-5 w-5" /> Continue to Chat
            </button>
        </div>
      </div>
    </div>
  );
};

export default DeliveryDiscussionModal;
