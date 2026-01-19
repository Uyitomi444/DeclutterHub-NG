
import React from 'react';
import { ORDERS } from '../../constants';
import { Order, OrderStatus } from '../../types';
import { MoreVertical } from 'lucide-react';

const TransactionsManagementPage: React.FC = () => {
    const formatPrice = (price: number) => new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN' }).format(price);

    const statusColors: Record<OrderStatus, string> = {
        'Pending Payment': 'bg-gray-100 text-gray-800',
        'In Escrow': 'bg-yellow-100 text-yellow-800',
        'Awaiting Confirmation': 'bg-blue-100 text-blue-800',
        'Completed': 'bg-green-100 text-green-800',
        'Disputed': 'bg-red-100 text-red-800',
        'Failed': 'bg-red-200 text-red-900',
    };

  return (
    <div>
      <h1 className="text-3xl font-bold font-serif text-primary-light dark:text-primary-dark mb-8">Transactions Management</h1>
      <div className="overflow-x-auto bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700">
        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
          <thead className="bg-gray-50 dark:bg-gray-700">
            <tr>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Order ID</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Product</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Amount</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Commission</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Status</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Date</th>
              <th scope="col" className="relative px-6 py-3"><span className="sr-only">Actions</span></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
            {ORDERS.map((order: Order) => (
              <tr key={order.id} className="hover:bg-gray-50 dark:hover:bg-gray-600">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-mono text-secondary-light dark:text-secondary-dark">{order.transactionId || order.id}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-primary-light dark:text-primary-dark">{order.productName}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-primary-light dark:text-primary-dark">{formatPrice(order.amount)}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-green-600 dark:text-green-400">{formatPrice(order.commission)}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                   <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${statusColors[order.status]}`}>
                    {order.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-secondary-light dark:text-secondary-dark">{order.date}</td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <button className="text-accent hover:text-accent-hover"><MoreVertical size={18} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TransactionsManagementPage;
