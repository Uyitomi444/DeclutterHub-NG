import React from 'react';
import { Link } from 'react-router-dom';

const ForgotPasswordPage: React.FC = () => {
  return (
    <div className="relative min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-background-light dark:bg-background-dark">
      <div className="absolute inset-0 bg-cover bg-center opacity-10" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1597852074332-27b9c45a7d3c?q=80&w=1587&auto=format&fit=crop')" }}></div>

      <div className="relative max-w-md w-full space-y-8 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm p-10 rounded-xl shadow-2xl">
        <div>
          <h2 className="mt-6 text-center text-3xl font-serif font-bold text-primary-light dark:text-primary-dark">
            Reset Your Password
          </h2>
          <p className="mt-2 text-center text-sm text-secondary-light dark:text-secondary-dark">
            Enter your email and we'll send you a link to get back into your account.
          </p>
        </div>
        <form className="mt-8 space-y-6" action="#" method="POST">
          <div className="rounded-md shadow-sm">
            <div>
              <label htmlFor="email-address" className="sr-only">Email address</label>
              <input
                id="email-address"
                name="email"
                type="email"
                autoComplete="email"
                required
                className="appearance-none rounded-md relative block w-full px-3 py-3 border border-gray-300 dark:border-gray-600 placeholder-gray-500 text-primary-light dark:text-primary-dark bg-white dark:bg-gray-800 focus:outline-none focus:ring-accent focus:border-accent sm:text-sm"
                placeholder="Email address"
              />
            </div>
          </div>
          
          <div>
            <button
              type="submit"
              className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-primary-light bg-accent hover:bg-accent-hover focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-500 transition-colors"
            >
              Send Reset Link
            </button>
          </div>
           <div className="text-center text-sm">
              <Link to="/login" className="font-medium text-accent hover:text-accent-hover">
                Back to Login
              </Link>
            </div>
        </form>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;
