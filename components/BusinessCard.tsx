
import React from 'react';
import { Link } from 'react-router-dom';
import { Business } from '../types';
import { Instagram, MapPin } from 'lucide-react';

interface BusinessCardProps {
  business: Business;
}

const BusinessCard: React.FC<BusinessCardProps> = ({ business }) => {
  return (
    <div className="group relative border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 bg-white dark:bg-gray-800 flex flex-col">
      <Link to={`/declutter-partners/${business.id}`} className="flex flex-col flex-grow">
        <div className="w-full h-48 overflow-hidden">
          <img
            src={business.logoUrl}
            alt={`${business.name} logo`}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            loading="lazy"
          />
        </div>
        <div className="p-4 flex flex-col flex-grow">
          <h3 className="text-lg font-semibold text-primary-light dark:text-primary-dark truncate">
            {business.name}
          </h3>
          <div className="flex flex-wrap gap-1 mt-2">
            {business.category.slice(0, 2).map(cat => (
                <span key={cat} className="text-xs bg-gray-200 dark:bg-gray-600 px-2 py-0.5 rounded-full text-secondary-light dark:text-secondary-dark">{cat}</span>
            ))}
          </div>
          <div className="flex items-center text-xs text-secondary-light dark:text-secondary-dark mt-2">
            <MapPin size={12} className="mr-1" />
            <span>{business.state}</span>
          </div>
        </div>
      </Link>
      <div className="p-4 pt-0 mt-auto">
        <a
            href={`https://instagram.com/${business.instagramHandle}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center bg-gray-100 dark:bg-gray-700 text-primary-light dark:text-primary-dark font-bold py-2 px-4 rounded-md text-sm hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
        >
            <Instagram size={16} className="mr-2" />
            Visit Instagram
        </a>
      </div>
    </div>
  );
};

export default BusinessCard;