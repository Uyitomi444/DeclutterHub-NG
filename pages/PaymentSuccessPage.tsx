import React from 'react';
import { useLocation, Link, Navigate } from 'react-router-dom';
import { CheckCircle, MessageSquare, ShoppingBag } from 'lucide-react';
import { Order } from '../types';

const PaymentSuccessPage: React.FC = () => {
  const location = useLocation();
  const { order } = (location.state as { order: Order }) || {};

  if (!order) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen flex items-center justify-center py-12 sm:py-20 px-4">
      <div className="success-card dark:bg-gray-800">
        <div className="header">
          <div className="image">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" strokeWidth="0"></g><g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"></g><g id="SVGRepo_iconCarrier"> <path d="M20 7L9.00004 18L3.99994 13" stroke="#000000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path> </g></svg>
          </div>
          <div className="content">
            <span className="title dark:text-green-300">Payment Successful</span>
            <p className="message dark:text-gray-400">
              Transaction ID: <span className="font-mono">{order.transactionId}</span>. Your payment is held securely in escrow.
            </p>
          </div>
          <div className="actions">
            <Link to="/messages" className="history">
              <MessageSquare size={18} className="mr-2" />
              Contact Seller
            </Link>
            <Link to="/marketplace" className="track dark:bg-gray-700 dark:text-gray-200 dark:border-gray-600">
              <ShoppingBag size={18} className="mr-2" />
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentSuccessPage;