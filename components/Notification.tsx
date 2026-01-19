import React, { useContext } from 'react';
import { NotificationContext } from '../contexts/NotificationContext';
import { CheckCircle, XCircle, Info, X } from 'lucide-react';

const Notification: React.FC = () => {
  const { notifications, removeNotification } = useContext(NotificationContext);

  const icons = {
    success: <CheckCircle className="h-6 w-6 text-green-500" />,
    error: <XCircle className="h-6 w-6 text-red-500" />,
    info: <Info className="h-6 w-6 text-blue-500" />,
  };

  const bgColors = {
    success: 'bg-green-50 dark:bg-green-900 border-green-400',
    error: 'bg-red-50 dark:bg-red-900 border-red-400',
    info: 'bg-blue-50 dark:bg-blue-900 border-blue-400',
  }

  return (
    <div className="fixed top-24 right-0 z-[100] w-full max-w-sm p-4 space-y-4">
      {notifications.map((notif) => (
        <div
          key={notif.id}
          className={`relative w-full p-4 pr-12 border-l-4 rounded-md shadow-lg flex items-start animate-slide-in ${bgColors[notif.type]}`}
        >
          <div className="flex-shrink-0">{icons[notif.type]}</div>
          <div className="ml-3">
            <p className="text-sm font-medium text-primary-light dark:text-primary-dark">{notif.message}</p>
          </div>
          <button
            onClick={() => removeNotification(notif.id)}
            className="absolute top-2 right-2 p-1 rounded-md hover:bg-gray-200 dark:hover:bg-gray-700 focus:outline-none"
          >
            <X className="h-5 w-5 text-secondary-light dark:text-secondary-dark" />
          </button>
          <style>{`
            .animate-slide-in {
              animation: slideIn 0.5s ease-out forwards;
            }
            @keyframes slideIn {
              from {
                opacity: 0;
                transform: translateX(100%);
              }
              to {
                opacity: 1;
                transform: translateX(0);
              }
            }
          `}</style>
        </div>
      ))}
    </div>
  );
};

export default Notification;