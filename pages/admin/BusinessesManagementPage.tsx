
import React from 'react';
// Fix: Renamed BUSINESSES to INITIAL_BUSINESSES to match export from constants.
import { INITIAL_BUSINESSES } from '../../constants';
import { Business } from '../../types';
import { MoreVertical, CheckCircle, XCircle, PauseCircle } from 'lucide-react';

const BusinessesManagementPage: React.FC = () => {
  const statusInfo = {
    Verified: { color: 'bg-green-100 text-green-800', icon: CheckCircle },
    Pending: { color: 'bg-yellow-100 text-yellow-800', icon: PauseCircle },
    Suspended: { color: 'bg-red-100 text-red-800', icon: XCircle },
  };

  return (
    <div>
      <h1 className="text-3xl font-bold font-serif text-primary-light dark:text-primary-dark mb-8">Businesses Management</h1>
      <div className="overflow-x-auto bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700">
        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
          <thead className="bg-gray-50 dark:bg-gray-700">
            <tr>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Business Name</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Instagram</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Category</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">State</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Status</th>
              <th scope="col" className="relative px-6 py-3"><span className="sr-only">Actions</span></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
            {/* Fix: Renamed BUSINESSES to INITIAL_BUSINESSES to match export from constants. */}
            {INITIAL_BUSINESSES.map((business: Business) => {
              const { color, icon: Icon } = statusInfo[business.status];
              return (
                <tr key={business.id} className="hover:bg-gray-50 dark:hover:bg-gray-600">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-primary-light dark:text-primary-dark">{business.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-secondary-light dark:text-secondary-dark">@{business.instagramHandle}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-secondary-light dark:text-secondary-dark">{business.category}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-secondary-light dark:text-secondary-dark">{business.state}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 inline-flex items-center text-xs leading-5 font-semibold rounded-full ${color}`}>
                      <Icon className="mr-1 h-3 w-3" />
                      {business.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button className="text-accent hover:text-accent-hover"><MoreVertical size={18} /></button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default BusinessesManagementPage;