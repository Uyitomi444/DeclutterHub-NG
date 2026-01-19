import React, { useContext, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { MessageSquare } from 'lucide-react';
import { AuthContext } from '../contexts/AuthContext';
// Fix: Renamed USERS to INITIAL_USERS to match the export from constants.
import { CHATS, INITIAL_USERS } from '../constants';

const ChatPage: React.FC = () => {
    const { user } = useContext(AuthContext);

    const userChats = useMemo(() => {
        if (!user) return [];
        return CHATS.filter(chat => chat.buyerId === user.id || chat.sellerId === user.id)
            .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
    }, [user]);

    const getOtherPartyName = (chat) => {
        if (!user) return 'User';
        const otherId = user.id === chat.buyerId ? chat.sellerId : chat.buyerId;
        // Fix: Renamed USERS to INITIAL_USERS to match the import.
        return INITIAL_USERS.find(u => u.id === otherId)?.name || 'Unknown User';
    };

    return (
        <div className="bg-background-light dark:bg-background-dark min-h-screen py-12 sm:py-16">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
                <h1 className="text-3xl sm:text-4xl font-serif font-bold mb-8 text-primary-light dark:text-primary-dark">My Messages</h1>
                
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
                    {userChats.length > 0 ? (
                        <ul className="divide-y divide-gray-200 dark:divide-gray-700">
                            {userChats.map(chat => (
                                <li key={chat.id}>
                                    <Link to={`/messages/${chat.id}`} className="block hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                                        <div className="p-4 sm:p-6 flex items-center space-x-4">
                                            <img src={chat.productImage} alt={chat.productName} className="h-16 w-16 sm:h-20 sm:w-20 rounded-lg object-cover flex-shrink-0" />
                                            <div className="flex-grow min-w-0">
                                                <div className="flex justify-between items-center">
                                                    <p className="text-sm font-semibold text-accent truncate">{chat.productName}</p>
                                                    <p className="text-xs text-secondary-light dark:text-secondary-dark">{new Date(chat.timestamp).toLocaleDateString()}</p>
                                                </div>
                                                <p className="font-bold text-primary-light dark:text-primary-dark truncate">
                                                    Conversation with {getOtherPartyName(chat)}
                                                </p>
                                                <p className="text-sm text-secondary-light dark:text-secondary-dark truncate">
                                                    {chat.lastMessage}
                                                </p>
                                            </div>
                                        </div>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <div className="text-center p-12">
                            <MessageSquare className="mx-auto h-12 w-12 text-gray-400" />
                            <h3 className="mt-2 text-xl font-medium text-primary-light dark:text-primary-dark">No messages yet</h3>
                            <p className="mt-1 text-sm text-secondary-light dark:text-secondary-dark">When you contact a seller, your conversations will appear here.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ChatPage;