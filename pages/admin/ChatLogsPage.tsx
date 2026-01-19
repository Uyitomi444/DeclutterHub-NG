
import React from 'react';
// Fix: Renamed USERS to INITIAL_USERS to match the export from constants.
// Fix: Removed unused PRODUCTS import that was causing an error.
import { CHATS, INITIAL_USERS } from '../../constants';

const ChatLogsPage: React.FC = () => {

    // Fix: Renamed USERS to INITIAL_USERS to match the import.
    const getPartyName = (id: string) => INITIAL_USERS.find(u => u.id === id)?.name || 'Unknown User';

    return (
        <div>
            <h1 className="text-3xl font-bold font-serif text-primary-light dark:text-primary-dark mb-8">Chat Logs</h1>
            <div className="overflow-x-auto bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700">
                <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                    <thead className="bg-gray-50 dark:bg-gray-700">
                        <tr>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Chat ID</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Participants</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Product</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Last Message</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Date</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                        {CHATS.map(chat => (
                            <tr key={chat.id} className="hover:bg-gray-50 dark:hover:bg-gray-600">
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-mono text-secondary-light dark:text-secondary-dark">{chat.id}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-primary-light dark:text-primary-dark">
                                    {getPartyName(chat.buyerId)} &harr; {getPartyName(chat.sellerId)}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-primary-light dark:text-primary-dark">{chat.productName}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-secondary-light dark:text-secondary-dark truncate max-w-xs">{chat.lastMessage}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-secondary-light dark:text-secondary-dark">{new Date(chat.timestamp).toLocaleString()}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ChatLogsPage;