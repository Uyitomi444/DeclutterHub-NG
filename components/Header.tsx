
import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ThemeContext } from '../App';
import { AuthContext } from '../contexts/AuthContext';
import { Sun, Moon, Menu, X, Search, MessageSquare, Heart } from 'lucide-react';
import LogoutConfirmationModal from './LogoutConfirmationModal';

const Header: React.FC = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const { user, logout } = useContext(AuthContext);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);
  const navigate = useNavigate();

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/marketplace', label: 'Marketplace' },
    { href: '/declutter-partners', label: 'Declutter Partners' },
    { href: '/dashboard', label: 'Sell' },
    { href: '/contact', label: 'Contact' },
  ];
  
  const handleLogoutClick = () => {
    setIsLogoutModalOpen(true);
  }

  const handleConfirmLogout = () => {
    logout();
    setIsLogoutModalOpen(false);
    navigate('/');
  }

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
      setIsMenuOpen(false);
    }
  };
  
  const AuthButtons: React.FC<{ mobile?: boolean }> = ({ mobile = false }) => (
    <>
      {user ? (
        <div className={`flex items-center ${mobile ? 'flex-col space-y-4 items-start' : 'space-x-4'}`}>
          <Link to="/messages" className={`flex items-center font-medium ${mobile ? 'text-base' : 'text-sm'} text-primary-light dark:text-primary-dark hover:text-accent dark:hover:text-accent transition-colors`}>
             <MessageSquare size={mobile ? 20 : 16} className="mr-1.5" /> Messages
          </Link>
           <Link to="/wishlist" className={`flex items-center font-medium ${mobile ? 'text-base' : 'text-sm'} text-primary-light dark:text-primary-dark hover:text-accent dark:hover:text-accent transition-colors`}>
             <Heart size={mobile ? 20 : 16} className="mr-1.5" /> Wishlist
          </Link>
          <Link to="/dashboard" className={`font-medium ${mobile ? 'text-base' : 'text-sm'} text-primary-light dark:text-primary-dark hover:text-accent dark:hover:text-accent transition-colors`}>
            Dashboard
          </Link>
          {['super-admin', 'moderator', 'finance-admin'].includes(user.role) && (
             <Link to="/admin" className={`font-medium ${mobile ? 'text-base' : 'text-sm'} text-primary-light dark:text-primary-dark hover:text-accent dark:hover:text-accent transition-colors`}>
               Admin
             </Link>
          )}
          <button
            onClick={handleLogoutClick}
            className={`inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-background-light bg-primary-light hover:bg-opacity-90 dark:text-background-dark dark:bg-primary-dark dark:hover:bg-opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent transition-colors ${mobile ? 'w-full justify-center' : ''}`}
          >
            Logout
          </button>
        </div>
      ) : (
         <div className={`flex items-center ${mobile ? 'flex-col space-y-4 items-start w-full' : ''}`}>
           <Link to="/login" className={`font-medium ${mobile ? 'text-base w-full' : 'text-sm'} text-primary-light dark:text-primary-dark hover:text-accent dark:hover:text-accent transition-colors`}>
            Log in
          </Link>
          <Link
            to="/register"
            className={`ml-4 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-background-light bg-primary-light hover:bg-opacity-90 dark:text-background-dark dark:bg-primary-dark dark:hover:bg-opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent transition-colors ${mobile ? 'ml-0 w-full justify-center' : ''}`}
          >
            Sign up
          </Link>
        </div>
      )}
    </>
  );

  return (
    <>
      <header className="sticky top-0 z-50 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-sm shadow-sm transition-colors duration-300">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex-shrink-0">
              <Link to="/" className="text-2xl font-bold font-serif text-primary-light dark:text-primary-dark tracking-wider">
                DeclutterHub<span className="text-accent">.</span>NG
              </Link>
            </div>
            
            <div className="hidden md:flex items-center justify-center flex-1 px-4">
              <div className="w-full max-w-sm">
                  <form onSubmit={handleSearchSubmit} className="relative">
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search items..."
                      className="w-full pl-4 pr-10 py-2 text-sm rounded-full bg-gray-100 dark:bg-gray-700 text-primary-light dark:text-primary-dark border-transparent focus:ring-2 focus:ring-accent focus:border-transparent transition"
                    />
                    <button type="submit" className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500 dark:text-gray-400 hover:text-accent dark:hover:text-accent">
                      <Search size={18} />
                    </button>
                  </form>
              </div>
            </div>

            <div className="hidden md:block">
              <div className="ml-4 flex items-center space-x-4">
                {navLinks.map((link) => (
                  <Link key={link.label} to={link.href} className="text-primary-light dark:text-primary-dark hover:text-accent dark:hover:text-accent px-3 py-2 rounded-md text-sm font-medium transition-colors">
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
            <div className="flex items-center">
              <button
                onClick={toggleTheme}
                className="p-2 rounded-full text-primary-light dark:text-primary-dark hover:bg-gray-200 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-white"
              >
                {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
              </button>
              <div className="hidden md:block ml-4">
                <AuthButtons />
              </div>
              <div className="md:hidden ml-2 flex items-center">
                <button
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                  className="inline-flex items-center justify-center p-2 rounded-md text-primary-light dark:text-primary-dark hover:bg-gray-200 dark:hover:bg-gray-700 focus:outline-none"
                >
                  {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
              </div>
            </div>
          </div>
        </div>
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-4 pt-2 pb-4">
              <form onSubmit={handleSearchSubmit} className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search items..."
                  className="w-full pl-4 pr-10 py-2 text-sm rounded-full bg-gray-100 dark:bg-gray-700 text-primary-light dark:text-primary-dark border-transparent focus:ring-2 focus:ring-accent focus:border-transparent transition"
                />
                <button type="submit" className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500 dark:text-gray-400 hover:text-accent dark:hover:text-accent">
                  <Search size={18} />
                </button>
              </form>
            </div>
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {navLinks.map((link) => (
                <Link key={link.label} to={link.href} className="block text-primary-light dark:text-primary-dark hover:text-accent dark:hover:text-accent px-3 py-2 rounded-md text-base font-medium transition-colors" onClick={() => setIsMenuOpen(false)}>
                  {link.label}
                </Link>
              ))}
            </div>
            <div className="pt-4 pb-3 border-t border-gray-200 dark:border-gray-700">
              <div className="px-5">
                <AuthButtons mobile />
              </div>
            </div>
          </div>
        )}
      </header>
      <LogoutConfirmationModal
        isOpen={isLogoutModalOpen}
        onClose={() => setIsLogoutModalOpen(false)}
        onConfirm={handleConfirmLogout}
      />
    </>
  );
};

export default Header;
