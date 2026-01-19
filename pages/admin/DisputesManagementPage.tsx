
import React, { useContext } from 'react';
import { DISPUTES, ORDERS } from '../../constants';
import { ShieldAlert, Check, User, ShoppingBag } from 'lucide-react';
import { NotificationContext } from '../../contexts/NotificationContext';

const DisputesManagementPage = () => {
    const { addNotification } = useContext(NotificationContext);

    const handleResolve = (disputeId: string) => {
        // In a real app, this would trigger a more complex flow
        addNotification({ message: `Dispute ${disputeId} has been marked as resolved.`, type: 'info' });
        // Here you would update the dispute status in your state management
    };

    return (
        <div>
            <h1 className="text-3xl font-bold font-serif text-primary-light dark:text-primary-dark mb-8">Dispute Center</h1>
            <div className="space-y-6">
                {DISPUTES.map(dispute => {
                    const order = ORDERS.find(o => o.id === dispute.orderId);
                    return (
                        <div key={dispute.id} className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md border border-gray-200 dark:border-gray-700">
                            <div className="flex justify-between items-start">
                                <div>
                                    <div className="flex items-center gap-3">
                                        <span className={`px-3 py-1 text-xs font-semibold rounded-full ${dispute.status === 'Open' ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'}`}>
                                            {dispute.status}
                                        </span>
                                        <p className="font-mono text-sm text-secondary-light dark:text-secondary-dark">ID: {dispute.id}</p>
                                    </div>
                                    <h2 className="text-xl font-bold mt-2">{dispute.reason}</h2>
                                    <p className="text-sm text-secondary-light dark:text-secondary-dark">Product: <span className="font-medium text-primary-light dark:text-primary-dark">{dispute.productName}</span></p>
                                </div>
                                <div className="text-right">
                                    <p className="text-sm font-medium">{new Date(dispute.date).toLocaleDateString()}</p>
                                    <p className="text-xs text-secondary-light dark:text-secondary-dark">Order: {dispute.orderId}</p>
                                </div>
                            </div>
                             <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                                <div className="text-sm space-y-1">
                                    <p className="flex items-center gap-2"><User size={14}/> <strong>Buyer:</strong> {order?.buyerId}</p>
                                    <p className="flex items-center gap-2"><ShoppingBag size={14}/> <strong>Seller:</strong> {order?.sellerName}</p>
                                </div>
                                {dispute.status === 'Open' && (
                                     <button onClick={() => handleResolve(dispute.id)} className="flex items-center gap-2 py-2 px-4 rounded-md text-sm font-semibold bg-green-600 text-white hover:bg-green-700">
                                         <Check size={16} /> Mark as Resolved
                                     </button>
                                )}
                            </div>
                        </div>
                    );
                })}
                 {DISPUTES.length === 0 && (
                    <div className="text-center py-16 border-2 border-dashed rounded-lg">
                        <ShieldAlert className="mx-auto h-12 w-12 text-gray-400" />
                        <h3 className="mt-2 text-xl font-medium text-primary-light dark:text-primary-dark">No Open Disputes</h3>
                        <p className="mt-1 text-sm text-secondary-light dark:text-secondary-dark">All is well in the marketplace.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default DisputesManagementPage;
