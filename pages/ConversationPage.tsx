
import React, { useState, useContext, useMemo, useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Send, Calendar, ArrowLeft } from 'lucide-react';
import { AuthContext } from '../contexts/AuthContext';
// Fix: Renamed USERS to INITIAL_USERS to match the export from constants.
// Fix: Renamed PRODUCTS to INITIAL_PRODUCTS to match export from constants.
import { CHATS, MESSAGES, INITIAL_PRODUCTS, INITIAL_USERS } from '../constants';
import InspectionModal from '../components/InspectionModal';

const ConversationPage: React.FC = () => {
    const { chatId } = useParams<{ chatId: string }>();
    const { user } = useContext(AuthContext);
    const [isInspectionModalOpen, setInspectionModalOpen] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const chat = useMemo(() => CHATS.find(c => c.id === chatId), [chatId]);
    const messages = useMemo(() => MESSAGES.filter(m => m.chatId === chatId).sort((a,b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()), [chatId]);
    
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    if (!chat || !user) {
        return <div className="p-8">Chat not found or you are not logged in.</div>;
    }

    // Fix: Renamed USERS to INITIAL_USERS to match the import.
    const otherParty = INITIAL_USERS.find(u => u.id === (user.id === chat.buyerId ? chat.sellerId : chat.buyerId));
    
    return (
        <>
            <div className="bg-background-light dark:bg-background-dark min-h-screen">
                <div className="container mx-auto p-0 sm:py-8 sm:px-4 max-w-4xl">
                    <div className="flex flex-col h-[calc(100vh-160px)] sm:h-[calc(100vh-200px)] bg-white dark:bg-gray-800 rounded-none sm:rounded-lg shadow-lg border border-gray-200 dark:border-gray-700">
                        {/* Header */}
                        <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
                            <div className="flex items-center gap-3">
                                <Link to="/messages" className="text-secondary-light dark:text-secondary-dark hover:text-primary-light dark:hover:text-primary-dark">
                                    <ArrowLeft size={20} />
                                </Link>
                                <img src={chat.productImage} alt={chat.productName} className="w-12 h-12 rounded-md object-cover" />
                                <div>
                                    <p className="font-bold text-primary-light dark:text-primary-dark">{chat.productName}</p>
                                    <p className="text-sm text-secondary-light dark:text-secondary-dark">with {otherParty?.name}</p>
                                </div>
                            </div>
                            <Link to={`/product/${chat.productId}`} className="text-sm py-2 px-4 border rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 transition">
                                View Listing
                            </Link>
                        </div>
                        
                        {/* Messages */}
                        <div className="flex-grow p-4 overflow-y-auto space-y-4">
                           {messages.map(message => (
                               <div key={message.id} className={`flex ${message.senderId === user.id ? 'justify-end' : 'justify-start'}`}>
                                   <div className={`max-w-xs md:max-w-md p-3 rounded-xl ${message.senderId === user.id ? 'bg-accent text-primary-light' : 'bg-gray-200 dark:bg-gray-700'}`}>
                                       <p>{message.text}</p>
                                       <p className={`text-xs mt-1 ${message.senderId === user.id ? 'text-primary-light/70' : 'text-secondary-light dark:text-secondary-dark/70'} text-right`}>
                                           {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                       </p>
                                   </div>
                               </div>
                           ))}
                           <div ref={messagesEndRef} />
                        </div>
                        
                        {/* Actions & Input */}
                        <div className="p-4 border-t border-gray-200 dark:border-gray-700">
                           <div className="flex justify-center mb-3">
                                <button onClick={() => setInspectionModalOpen(true)} className="flex items-center gap-2 py-2 px-4 rounded-full text-sm font-semibold bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300 hover:bg-blue-200 dark:hover:bg-blue-900">
                                    <Calendar size={16} /> Schedule Inspection
                                </button>
                           </div>
                           <div className="flex items-center gap-3">
                                <input type="text" placeholder="Type your message..." className="w-full py-2 px-4 rounded-full bg-gray-100 dark:bg-gray-700 border-transparent focus:ring-2 focus:ring-accent" />
                                <button className="bg-accent text-primary-light p-3 rounded-full hover:bg-accent-hover transition">
                                    <Send size={20} />
                                </button>
                           </div>
                        </div>
                    </div>
                </div>
            </div>
            <InspectionModal 
                isOpen={isInspectionModalOpen} 
                onClose={() => setInspectionModalOpen(false)}
                // Fix: Renamed PRODUCTS to INITIAL_PRODUCTS to match export from constants.
                product={INITIAL_PRODUCTS.find(p => p.id === chat.productId)!}
            />
        </>
    );
};

export default ConversationPage;