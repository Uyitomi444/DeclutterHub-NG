
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MessageSquare, X, Search, PlusCircle, User, Phone, HelpCircle } from 'lucide-react';
import ContactSupportModal from './ContactSupportModal';
import FaqModal from './FaqModal';

const Chatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isSupportModalOpen, setIsSupportModalOpen] = useState(false);
  const [isFaqModalOpen, setIsFaqModalOpen] = useState(false);
  const navigate = useNavigate();

  const handleQuickReply = (action: string) => {
    setIsOpen(false);
    if (action === 'search') {
      navigate('/search');
    } else if (action === 'sell') {
      navigate('/dashboard');
    } else if (action === 'listings') {
      navigate('/dashboard');
    } else if (action === 'support') {
      setIsSupportModalOpen(true);
    } else if (action === 'faq') {
      setIsFaqModalOpen(true);
    }
  };

  return (
    <>
      <div className="fixed bottom-5 right-5 z-50">
        {isOpen && (
          <div className="bg-white dark:bg-gray-800 w-72 rounded-lg shadow-xl border border-gray-200 dark:border-gray-700 mb-4 animate-fade-in-up">
            <div className="p-4 bg-primary-light dark:bg-gray-900 rounded-t-lg">
              <h3 className="font-serif font-semibold text-white">Hello! I'm DeclutBot.</h3>
              <p className="text-sm text-gray-300">How can I help you today?</p>
            </div>
            <div className="p-4 space-y-3">
              <button onClick={() => handleQuickReply('search')} className="w-full flex items-center p-2 rounded-md text-sm font-medium text-primary-light dark:text-primary-dark hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                <Search className="h-5 w-5 mr-3 text-accent" /> Find a product
              </button>
              <button onClick={() => handleQuickReply('sell')} className="w-full flex items-center p-2 rounded-md text-sm font-medium text-primary-light dark:text-primary-dark hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                <PlusCircle className="h-5 w-5 mr-3 text-accent" /> Post an item
              </button>
              <button onClick={() => handleQuickReply('faq')} className="w-full flex items-center p-2 rounded-md text-sm font-medium text-primary-light dark:text-primary-dark hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                <HelpCircle className="h-5 w-5 mr-3 text-accent" /> FAQs & Help
              </button>
              <button onClick={() => handleQuickReply('support')} className="w-full flex items-center p-2 rounded-md text-sm font-medium text-primary-light dark:text-primary-dark hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                <Phone className="h-5 w-5 mr-3 text-accent" /> Contact Support
              </button>
            </div>
          </div>
        )}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="bg-accent hover:bg-accent-hover text-primary-light rounded-full p-4 shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent transition-transform transform hover:scale-110"
          aria-label="Toggle Chatbot"
        >
          {isOpen ? <X size={24} /> : <MessageSquare size={24} />}
        </button>
        <style>{`
          .animate-fade-in-up {
              animation: fadeInUp 0.3s ease-out forwards;
          }
          @keyframes fadeInUp {
              from {
                  opacity: 0;
                  transform: translateY(10px);
              }
              to {
                  opacity: 1;
                  transform: translateY(0);
              }
          }
        `}</style>
      </div>
      <ContactSupportModal isOpen={isSupportModalOpen} onClose={() => setIsSupportModalOpen(false)} />
      <FaqModal isOpen={isFaqModalOpen} onClose={() => setIsFaqModalOpen(false)} />
    </>
  );
};

export default Chatbot;
