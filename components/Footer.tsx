import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-primary-light text-primary-dark">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <h2 className="text-xl font-bold font-serif tracking-wider">DeclutterHub<span className="text-accent">.</span>NG</h2>
            <p className="mt-4 text-sm text-gray-400">Turn your clutter into cash.</p>
            <div className="mt-6 flex">
              <ul className="wrapper">
                  <li className="icon facebook">
                      <span className="tooltip">Facebook</span>
                      <span><Facebook size={20} /></span>
                  </li>
                  <li className="icon twitter">
                      <span className="tooltip">Twitter</span>
                      <span><Twitter size={20} /></span>
                  </li>
                  <li className="icon instagram">
                      <span className="tooltip">Instagram</span>
                      <span><Instagram size={20} /></span>
                  </li>
              </ul>
            </div>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider">Explore</h3>
            <ul className="mt-4 space-y-2">
              <li><Link to="/" className="text-sm text-gray-400 hover:text-accent transition-colors">Home</Link></li>
              <li><Link to="/marketplace" className="text-sm text-gray-400 hover:text-accent transition-colors">Marketplace</Link></li>
              <li><Link to="/declutter-partners" className="text-sm text-gray-400 hover:text-accent transition-colors">Declutter Partners</Link></li>
              <li><Link to="/dashboard" className="text-sm text-gray-400 hover:text-accent transition-colors">Sell an Item</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider">Legal & Support</h3>
            <ul className="mt-4 space-y-2">
              <li><Link to="/contact" className="text-sm text-gray-400 hover:text-accent transition-colors">Contact Us</Link></li>
              <li><Link to="/privacy-policy" className="text-sm text-gray-400 hover:text-accent transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms-of-service" className="text-sm text-gray-400 hover:text-accent transition-colors">Terms of Service</Link></li>
              <li><Link to="/safety-tips" className="text-sm text-gray-400 hover:text-accent transition-colors">Safety Tips</Link></li>
            </ul>
          </div>
          <div>
             <h3 className="text-sm font-semibold uppercase tracking-wider">Newsletter</h3>
             <p className="mt-4 text-sm text-gray-400">Subscribe for the latest deals.</p>
             <form className="mt-4 flex">
              <input type="email" placeholder="Your email" className="w-full px-4 py-2 rounded-l-md bg-gray-800 text-white border-gray-700 focus:ring-accent focus:border-accent" />
              <button type="submit" className="px-4 py-2 rounded-r-md bg-accent text-primary-light font-semibold hover:bg-accent-hover transition-colors">
                Go
              </button>
             </form>
          </div>
        </div>
        <div className="mt-12 border-t border-gray-800 pt-8 text-center text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} DeclutterHub NG. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;