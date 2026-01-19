import React from 'react';
import { Link } from 'react-router-dom';
import { Category } from '../types';

interface CategoryCardProps {
  category: Category;
}

const CategoryCard: React.FC<CategoryCardProps> = ({ category }) => {
  return (
    <Link to={`/category/${category.slug}`} className="group relative block w-full h-64 sm:h-80 lg:h-96 overflow-hidden rounded-lg shadow-lg">
      <div 
        className="absolute inset-0 bg-cover bg-center w-full h-full transition-transform duration-500 ease-in-out group-hover:scale-110"
        style={{ backgroundImage: `url(${category.imageUrl})` }}
      ></div>
      <div className="absolute inset-0 bg-black bg-opacity-40 group-hover:bg-opacity-50 transition-opacity duration-300"></div>
      <div className="relative h-full flex flex-col items-center justify-center p-4">
        <h3 className="text-2xl sm:text-3xl font-serif font-semibold text-white tracking-wider">
          {category.name}
        </h3>
        <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <span className="inline-block bg-accent text-primary-light font-semibold py-2 px-6 rounded-md text-sm">
            Shop Now
          </span>
        </div>
      </div>
    </Link>
  );
};

export default CategoryCard;