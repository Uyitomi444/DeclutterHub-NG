import React from 'react';
import { Link } from 'react-router-dom';

const Hero: React.FC = () => {
  return (
    <div className="relative h-[60vh] md:h-[80vh] w-full flex items-center justify-center text-center bg-background-light dark:bg-background-dark overflow-hidden">
      <div
        className="absolute top-0 left-0 w-full h-full bg-cover bg-center opacity-20"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=1858&auto=format&fit=crop')" }}
      ></div>
      <div className="relative z-10 p-4">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold tracking-tight text-primary-light dark:text-primary-dark">
          Declutter your space.
          <br />
          Earn while you do.
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-secondary-light dark:text-secondary-dark">
          Nigeria's elegant marketplace for selling what you don't need.
        </p>
        <div className="mt-8">
          <Link
            to="/dashboard"
            className="inline-block bg-accent text-primary-light font-bold py-3 px-8 rounded-md text-lg hover:bg-accent-hover transition-transform transform hover:scale-105"
          >
            Start Decluttering
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Hero;