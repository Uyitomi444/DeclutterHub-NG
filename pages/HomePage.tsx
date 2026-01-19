import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import ProductCard from '../components/ProductCard';
import ProductCardSkeleton from '../components/ProductCardSkeleton';
import SearchFilter from '../components/SearchFilter';
import BusinessCard from '../components/BusinessCard';
import { CATEGORIES } from '../constants';
import { Product, Business } from '../types';
import * as storage from '../services/storageService';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import { ChevronRight, Tag } from 'lucide-react';
import Notice from '../components/Notice';
import FlowingMenu from '../components/animations/FlowingMenu';

const HomePage: React.FC = () => {
  const [popularProducts, setPopularProducts] = useState<Product[]>([]);
  const [featuredBusinesses, setFeaturedBusinesses] = useState<Business[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setPopularProducts(storage.getProducts().slice(0, 8));
      setFeaturedBusinesses(storage.getBusinesses().filter(b => b.status === 'Verified').slice(0, 4));
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const categoryItems = CATEGORIES.map(category => ({
    link: `#/category/${category.slug}`,
    text: category.name,
    image: category.imageUrl,
  }));

  return (
    <div>
      <Hero />
      
      <section className="py-16 sm:py-24 bg-background-light dark:bg-background-dark">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 mb-8">
            <Notice />
        </div>
        <SearchFilter />
      </section>

      <section id="categories" className="py-16 sm:py-24 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-primary-light dark:text-primary-dark">Browse by Category</h2>
            <p className="mt-4 text-lg text-secondary-light dark:text-secondary-dark">Find what you're looking for, faster.</p>
          </div>
          <div className="h-[70vh] relative">
            <FlowingMenu items={categoryItems} />
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-background-light dark:bg-background-dark">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-primary-light dark:text-primary-dark">Popular Items</h2>
            <p className="mt-4 text-lg text-secondary-light dark:text-secondary-dark">Check out what's trending on DeclutterHub.</p>
          </div>
          {loading ? (
             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
                {Array.from({ length: 4 }).map((_, index) => <ProductCardSkeleton key={index} />)}
            </div>
          ) : (
            <Swiper
              modules={[Navigation, Pagination, Autoplay]}
              spaceBetween={30}
              slidesPerView={1}
              navigation
              pagination={{ clickable: true }}
              autoplay={{ delay: 5000, disableOnInteraction: false }}
              breakpoints={{
                640: { slidesPerView: 2 },
                768: { slidesPerView: 3 },
                1024: { slidesPerView: 4 },
              }}
            >
              {popularProducts.map((product) => (
                <SwiperSlide key={product.id}>
                  <ProductCard product={product} />
                </SwiperSlide>
              ))}
            </Swiper>
          )}
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-12">
            <div className="text-left">
                <h2 className="text-3xl sm:text-4xl font-serif font-bold text-primary-light dark:text-primary-dark">Verified Declutter Businesses</h2>
                <p className="mt-4 text-lg text-secondary-light dark:text-secondary-dark">Shop from trusted and established sellers.</p>
            </div>
             <Link to="/declutter-partners" className="hidden sm:inline-flex items-center text-accent font-semibold hover:underline">
                View All <ChevronRight size={20} />
            </Link>
          </div>
           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
             {featuredBusinesses.map(business => (
                <BusinessCard key={business.id} business={business} />
             ))}
           </div>
           <div className="text-center mt-8 sm:hidden">
              <Link to="/declutter-partners" className="inline-flex items-center text-accent font-semibold hover:underline">
                    View All <ChevronRight size={20} />
                </Link>
           </div>
        </div>
      </section>

      <section className="bg-accent text-primary-light py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl sm:text-4xl font-serif font-bold">Declutter Your Home Today</h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg">
                Join thousands of Nigerians turning their unused items into cash. It’s simple, secure, and rewarding.
            </p>
            <div className="mt-8 flex justify-center">
              <Link to="/dashboard">
                <div className="tooltip-button" data-tooltip="Start Selling">
                  <div className="tooltip-button-wrapper">
                    <div className="text">Sell an Item</div>
                    <span className="icon">
                      <Tag />
                    </span>
                  </div>
                </div>
              </Link>
            </div>
        </div>
      </section>

    </div>
  );
};

export default HomePage;