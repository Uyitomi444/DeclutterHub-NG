
import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Chrome, Eye, EyeOff } from 'lucide-react';
import { AuthContext } from '../contexts/AuthContext';
import { NotificationContext } from '../contexts/NotificationContext';
import { NIGERIAN_STATES } from '../constants';

const RegisterPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    state: NIGERIAN_STATES[0],
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const { register } = useContext(AuthContext);
  const { addNotification } = useContext(NotificationContext);
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { name, email, password, confirmPassword, state } = formData;
    
    // Validation
    if (!name || !email || !password || !confirmPassword || !state) {
      addNotification({ message: 'Please fill in all fields.', type: 'error' });
      return;
    }
    if (password !== confirmPassword) {
      addNotification({ message: 'Passwords do not match.', type: 'error' });
      return;
    }
    if (password.length < 6) {
        addNotification({ message: 'Password must be at least 6 characters long.', type: 'error'});
        return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        addNotification({ message: 'Please enter a valid email address.', type: 'error'});
        return;
    }

    const { success, message } = register({ name, email, password, state });

    if (success) {
      addNotification({ message, type: 'success' });
      setTimeout(() => navigate('/login'), 2000);
    } else {
      addNotification({ message, type: 'error' });
    }
  };


  return (
    <div className="relative min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-background-light dark:bg-background-dark">
      <div className="absolute inset-0 bg-cover bg-center opacity-10" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1618220179428-22790b461013?q=80&w=1854&auto=format&fit=crop')" }}></div>

      <div className="relative max-w-md w-full space-y-8 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm p-10 rounded-xl shadow-2xl">
        <div>
          <h2 className="mt-6 text-center text-3xl font-serif font-bold text-primary-light dark:text-primary-dark">
            Create an Account
          </h2>
          <p className="mt-2 text-center text-sm text-secondary-light dark:text-secondary-dark">
            Already have one?{' '}
            <Link to="/login" className="font-medium text-accent hover:text-accent-hover">
              Sign in
            </Link>
          </p>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="rounded-md shadow-sm space-y-4">
            <div>
              <label htmlFor="full-name" className="sr-only">Full Name</label>
              <input
                id="full-name"
                name="name"
                type="text"
                required
                value={formData.name}
                onChange={handleChange}
                className="appearance-none rounded-md relative block w-full px-3 py-3 border border-gray-300 dark:border-gray-600 placeholder-gray-500 text-primary-light dark:text-primary-dark bg-white dark:bg-gray-800 focus:outline-none focus:ring-accent focus:border-accent sm:text-sm"
                placeholder="Full Name"
              />
            </div>
            <div>
              <label htmlFor="email-address" className="sr-only">Email address</label>
              <input
                id="email-address"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="appearance-none rounded-md relative block w-full px-3 py-3 border border-gray-300 dark:border-gray-600 placeholder-gray-500 text-primary-light dark:text-primary-dark bg-white dark:bg-gray-800 focus:outline-none focus:ring-accent focus:border-accent sm:text-sm"
                placeholder="Email address"
              />
            </div>
             <div className="relative">
              <label htmlFor="password" className="sr-only">Password</label>
              <input
                id="password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="new-password"
                required
                value={formData.password}
                onChange={handleChange}
                className="appearance-none rounded-md relative block w-full px-3 py-3 border border-gray-300 dark:border-gray-600 placeholder-gray-500 text-primary-light dark:text-primary-dark bg-white dark:bg-gray-800 focus:outline-none focus:ring-accent focus:border-accent sm:text-sm"
                placeholder="Password"
              />
               <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500 dark:text-gray-400">
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
            <div className="relative">
              <label htmlFor="confirm-password" className="sr-only">Confirm Password</label>
              <input
                id="confirm-password"
                name="confirmPassword"
                type={showConfirmPassword ? 'text' : 'password'}
                autoComplete="new-password"
                required
                value={formData.confirmPassword}
                onChange={handleChange}
                className="appearance-none rounded-md relative block w-full px-3 py-3 border border-gray-300 dark:border-gray-600 placeholder-gray-500 text-primary-light dark:text-primary-dark bg-white dark:bg-gray-800 focus:outline-none focus:ring-accent focus:border-accent sm:text-sm"
                placeholder="Confirm Password"
              />
               <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)} className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500 dark:text-gray-400">
                {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
            <div>
                <label htmlFor="state" className="sr-only">State</label>
                <select id="state" name="state" required value={formData.state} onChange={handleChange} className="appearance-none rounded-md relative block w-full px-3 py-3 border border-gray-300 dark:border-gray-600 text-primary-light dark:text-primary-dark bg-white dark:bg-gray-800 focus:outline-none focus:ring-accent focus:border-accent sm:text-sm">
                    {NIGERIAN_STATES.map(state => <option key={state} value={state}>{state}</option>)}
                </select>
            </div>
          </div>

          <div>
            <button
              type="submit"
              className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-primary-light bg-accent hover:bg-accent-hover focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-500 transition-colors"
            >
              Create Account
            </button>
          </div>
          
           <div className="relative flex py-2 items-center">
              <div className="flex-grow border-t border-gray-300 dark:border-gray-600"></div>
              <span className="flex-shrink mx-4 text-secondary-light dark:text-secondary-dark text-sm">Or continue with</span>
              <div className="flex-grow border-t border-gray-300 dark:border-gray-600"></div>
          </div>

           <div>
            <button
              type="button"
              className="group relative w-full flex justify-center items-center py-3 px-4 border border-gray-300 dark:border-gray-600 text-sm font-medium rounded-md text-primary-light dark:text-primary-dark bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 transition-colors"
            >
              <Chrome className="h-5 w-5 mr-2" />
              Continue with Google
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RegisterPage;