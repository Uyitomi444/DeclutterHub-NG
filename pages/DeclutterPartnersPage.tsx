
import React, { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Building, Search } from 'lucide-react';
import { CATEGORIES, NIGERIAN_STATES } from '../constants';
import * as storage from '../services/storageService';
import BusinessCard from '../components/BusinessCard';
import { Business } from '../types';

const DeclutterPartnersPage: React.FC = () => {
    const [businesses, setBusinesses] = useState<Business[]>([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [categoryFilter, setCategoryFilter] = useState('All');
    const [stateFilter, setStateFilter] = useState('All');

    useEffect(() => {
        setBusinesses(storage.getBusinesses().filter(b => b.subscriptionStatus === 'Active'));
    }, []);

    const filteredBusinesses = useMemo(() => {
        return businesses.filter(business => {
            const matchesSearch = searchTerm === '' ||
                business.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                business.description.toLowerCase().includes(searchTerm.toLowerCase());
            
            const matchesCategory = categoryFilter === 'All' || business.category.includes(categoryFilter);

            const matchesState = stateFilter === 'All' || business.state === stateFilter;

            return matchesSearch && matchesCategory && matchesState;
        });
    }, [searchTerm, categoryFilter, stateFilter, businesses]);

    return (
        <div className="bg-background-light dark:bg-background-dark min-h-screen">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
                <div className="text-center mb-12">
                    <h1 className="text-4xl sm:text-5xl font-serif font-bold text-primary-light dark:text-primary-dark">Verified Declutter Businesses</h1>
                    <p className="mt-4 text-lg text-secondary-light dark:text-secondary-dark max-w-2xl mx-auto">
                        Discover and shop from our trusted network of professional resellers and declutter experts across Nigeria.
                    </p>
                    <Link 
                        to="/register-business"
                        className="mt-6 inline-flex items-center bg-accent text-primary-light font-bold py-2 px-6 rounded-md text-base hover:bg-accent-hover transition-transform transform hover:scale-105"
                    >
                        <Building size={18} className="mr-2" />
                        Become a Declutter Partner
                    </Link>
                </div>
                
                {/* Filters */}
                <div className="sticky top-20 z-30 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-sm p-4 rounded-lg shadow-md border border-gray-200 dark:border-gray-700 mb-10">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="Search by name or keyword..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-10 pr-4 py-2 text-base rounded-md bg-gray-100 dark:bg-gray-700 text-primary-light dark:text-primary-dark border-transparent focus:ring-2 focus:ring-accent focus:border-transparent"
                            />
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                        </div>
                        <div>
                            <select 
                                value={categoryFilter}
                                onChange={(e) => setCategoryFilter(e.target.value)}
                                className="w-full py-2 px-3 text-base rounded-md bg-gray-100 dark:bg-gray-700 border-transparent focus:ring-2 focus:ring-accent focus:border-transparent"
                            >
                                <option value="All">All Categories</option>
                                {CATEGORIES.map(cat => <option key={cat.slug} value={cat.name}>{cat.name}</option>)}
                            </select>
                        </div>
                        <div>
                            <select 
                                value={stateFilter}
                                onChange={(e) => setStateFilter(e.target.value)}
                                className="w-full py-2 px-3 text-base rounded-md bg-gray-100 dark:bg-gray-700 border-transparent focus:ring-2 focus:ring-accent focus:border-transparent"
                            >
                                <option value="All">All States</option>
                                {NIGERIAN_STATES.map(state => <option key={state} value={state}>{state}</option>)}
                            </select>
                        </div>
                    </div>
                </div>

                {/* Business Listings */}
                {filteredBusinesses.length > 0 ? (
                     <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">
                        {filteredBusinesses.map(business => (
                            <BusinessCard key={business.id} business={business} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-16">
                        <p className="text-xl text-gray-500 dark:text-gray-400">No businesses found matching your criteria.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default DeclutterPartnersPage;