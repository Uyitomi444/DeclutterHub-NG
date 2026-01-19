
import React from 'react';
import { X } from 'lucide-react';

interface FaqModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const FaqModal: React.FC<FaqModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] bg-black bg-opacity-50 flex items-center justify-center p-4" onClick={onClose}>
      <div 
        className="bg-white dark:bg-gray-800 rounded-lg shadow-xl w-full max-w-2xl p-6 relative animate-fade-in-up"
        onClick={(e) => e.stopPropagation()}
      >
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
          <X size={24} />
        </button>
        <h2 className="text-2xl font-serif font-bold text-primary-light dark:text-primary-dark mb-4">Frequently Asked Questions</h2>
        <div className="space-y-4 max-h-[70vh] overflow-y-auto pr-4">
          
          <details className="group" open>
            <summary className="flex justify-between items-center font-medium cursor-pointer list-none">
              <span className="text-lg">How do I sell an item?</span>
              <span className="transition group-open:rotate-180">
                <svg fill="none" height="24" shapeRendering="geometricPrecision" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
              </span>
            </summary>
            <p className="text-secondary-light dark:text-secondary-dark mt-3 group-open:animate-fadeIn">
              To sell an item, go to your Dashboard, fill out the "List a New Item" form with details and photos, agree to our seller policy, and publish your listing.
            </p>
          </details>

          <details className="group">
            <summary className="flex justify-between items-center font-medium cursor-pointer list-none">
              <span className="text-lg">What is the Product Inspection Agreement?</span>
              <span className="transition group-open:rotate-180">
                <svg fill="none" height="24" shapeRendering="geometricPrecision" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
              </span>
            </summary>
            <p className="text-secondary-light dark:text-secondary-dark mt-3 group-open:animate-fadeIn">
              This is a mandatory agreement where sellers allow buyers to physically inspect an item before payment. This builds trust and ensures transparency. You must agree to this before you can list any item.
            </p>
          </details>
          
           <details className="group">
            <summary className="flex justify-between items-center font-medium cursor-pointer list-none">
              <span className="text-lg">How do I schedule an inspection?</span>
              <span className="transition group-open:rotate-180">
                <svg fill="none" height="24" shapeRendering="geometricPrecision" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
              </span>
            </summary>
            <p className="text-secondary-light dark:text-secondary-dark mt-3 group-open:animate-fadeIn">
             After messaging a seller about an item, you can use the "Schedule Inspection" button inside the chat window. Propose a date and time, and wait for the seller to confirm.
            </p>
          </details>

          <details className="group">
            <summary className="flex justify-between items-center font-medium cursor-pointer list-none">
              <span className="text-lg">What are the commission fees?</span>
              <span className="transition group-open:rotate-180">
                <svg fill="none" height="24" shapeRendering="geometricPrecision" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
              </span>
            </summary>
            <p className="text-secondary-light dark:text-secondary-dark mt-3 group-open:animate-fadeIn">
              DeclutterHub NG takes a small percentage commission from every successful sale to keep the platform running. The rates are displayed on your dashboard and can be found in our Terms of Service.
            </p>
          </details>
          
          <details className="group">
            <summary className="flex justify-between items-center font-medium cursor-pointer list-none">
              <span className="text-lg">Safety Tips for Buyers and Sellers</span>
              <span className="transition group-open:rotate-180">
                <svg fill="none" height="24" shapeRendering="geometricPrecision" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
              </span>
            </summary>
            <ul className="text-secondary-light dark:text-secondary-dark mt-3 group-open:animate-fadeIn list-disc pl-5">
                <li>Always meet in a safe, public place for inspections.</li>
                <li>Never share personal financial information like bank details or card numbers in the chat.</li>
                <li>Verify the item's condition thoroughly before making payment.</li>
                <li>Report any suspicious activity or users to our support team immediately.</li>
            </ul>
          </details>

        </div>
        <style>{`
          .animate-fade-in-up {
              animation: fadeInUp 0.3s ease-out forwards;
          }
          @keyframes fadeInUp {
              from { opacity: 0; transform: translateY(20px) scale(0.95); }
              to { opacity: 1; transform: translateY(0) scale(1); }
          }
        `}</style>
      </div>
    </div>
  );
};

export default FaqModal;
