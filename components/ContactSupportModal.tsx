import React, { useContext } from 'react';
import { X } from 'lucide-react';
import { NotificationContext } from '../contexts/NotificationContext';

interface ContactSupportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ContactSupportModal: React.FC<ContactSupportModalProps> = ({ isOpen, onClose }) => {
  const { addNotification } = useContext(NotificationContext);

  if (!isOpen) return null;
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addNotification({ message: 'Support message sent! We will get back to you soon.', type: 'success' });
    onClose();
  }

  return (
    <div className="fixed inset-0 z-[60] bg-black bg-opacity-50 flex items-center justify-center p-4" onClick={onClose}>
      <div 
        className="bg-white dark:bg-gray-800 rounded-lg shadow-xl w-full max-w-md p-6 relative animate-fade-in-up"
        onClick={(e) => e.stopPropagation()}
      >
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
          <X size={24} />
        </button>
        <h2 className="text-2xl font-serif font-bold text-primary-light dark:text-primary-dark mb-4">Contact Support</h2>
        <p className="text-sm text-secondary-light dark:text-secondary-dark mb-6">Have a question or need help? Fill out the form below.</p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="support-email" className="block text-sm font-medium text-secondary-light dark:text-secondary-dark">Your Email</label>
            <input type="email" id="support-email" required className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-accent focus:border-accent" />
          </div>
          <div>
            <label htmlFor="support-message" className="block text-sm font-medium text-secondary-light dark:text-secondary-dark">Message</label>
            <textarea id="support-message" rows={4} required className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-accent focus:border-accent"></textarea>
          </div>
          <div className="pt-2">
            <button type="submit" className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-primary-light bg-accent hover:bg-accent-hover">
              Send Message
            </button>
          </div>
        </form>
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

export default ContactSupportModal;
