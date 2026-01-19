
import React from 'react';
import { X, ShieldCheck } from 'lucide-react';

interface BuyerProtectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAgree: () => void;
}

const BuyerProtectionModal: React.FC<BuyerProtectionModalProps> = ({ isOpen, onClose, onAgree }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[70] bg-black bg-opacity-60 flex items-center justify-center p-4" onClick={onClose}>
      <div 
        className="bg-white dark:bg-gray-800 rounded-lg shadow-xl w-full max-w-lg p-6 sm:p-8 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
          <X size={24} />
        </button>
        <div className="flex items-center gap-3 mb-4">
            <ShieldCheck className="h-8 w-8 text-accent" />
            <h2 className="text-2xl font-serif font-bold text-primary-light dark:text-primary-dark">Buyer Protection Policy</h2>
        </div>
        <div className="prose prose-sm dark:prose-invert max-h-[50vh] overflow-y-auto pr-4">
            <p className="font-semibold">Your safety is our priority. Please review our buyer protection policy before payment.</p>
            <p>
                DeclutterHub NG provides buyer protection by holding payments in a secure escrow (simulation) until the product is received and confirmed by you.
            </p>
            <ul>
                <li><strong>Payment in Escrow:</strong> Your payment is held securely by us after you pay. The seller does not receive the money immediately.</li>
                <li><strong>Confirmation Window:</strong> You have a 48-hour window after receiving the item to confirm that it matches the description.</li>
                <li><strong>Release of Funds:</strong> Only when you confirm satisfaction are the funds released to the seller.</li>
                <li><strong>Dispute Resolution:</strong> If the item is not as described, you can raise a dispute within the confirmation window. Our team will mediate to ensure a fair resolution.</li>
            </ul>
            <p>By proceeding, you agree to these terms.</p>
        </div>
        <div className="mt-6">
            <button
                onClick={onAgree}
                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-lg font-medium text-primary-light bg-accent hover:bg-accent-hover focus:outline-none"
            >
                Accept and Continue
            </button>
        </div>
      </div>
    </div>
  );
};

export default BuyerProtectionModal;
