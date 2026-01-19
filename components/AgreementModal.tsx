import React, { useState } from 'react';
import { X } from 'lucide-react';

interface AgreementModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAgree: () => void;
}

const AgreementModal: React.FC<AgreementModalProps> = ({ isOpen, onClose, onAgree }) => {
  const [isChecked, setIsChecked] = useState(false);

  if (!isOpen) return null;

  const handleAgree = () => {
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
        <h2 className="text-2xl font-serif font-bold text-primary-light dark:text-primary-dark mb-4">Seller Agreement Policy</h2>
        <div className="prose prose-sm dark:prose-invert max-h-[50vh] overflow-y-auto pr-4">
            <p className="font-semibold">Before you list your item, please read and agree to the following terms:</p>
            <p>
                By uploading this product, you agree that any interested buyer has the right to inspect or verify the product physically before completing payment.
            </p>
            <p>
                DeclutterHub NG is not responsible for any false representations, but we encourage honesty and transparency for all listings. Failure to comply may result in the suspension of your account.
            </p>
            <ul>
                <li>You confirm that the item is accurately described and the photos are recent and truthful.</li>
                <li>You agree to make the item available for physical inspection by a potential buyer at a mutually agreed safe public location.</li>
                <li>You understand that DeclutterHub NG will deduct a commission from the final sale price upon a successful transaction.</li>
            </ul>
        </div>
        <div className="mt-6 space-y-4">
            <div className="flex items-center">
                <input
                    id="agreement-checkbox"
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => setIsChecked(!isChecked)}
                    className="h-4 w-4 text-accent bg-gray-100 border-gray-300 rounded focus:ring-accent"
                />
                <label htmlFor="agreement-checkbox" className="ml-2 block text-sm text-primary-light dark:text-primary-dark">
                    I have read and agree to the Seller Agreement Policy.
                </label>
            </div>
            <button
                onClick={handleAgree}
                disabled={!isChecked}
                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-lg font-medium text-primary-light bg-accent hover:bg-accent-hover disabled:bg-gray-400 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-500"
            >
                Agree and Continue
            </button>
        </div>
      </div>
    </div>
  );
};

export default AgreementModal;
