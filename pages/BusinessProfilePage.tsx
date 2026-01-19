
import React from 'react';
import { useParams } from 'react-router-dom';
import * as storage from '../services/storageService';
import { Instagram, Mail, Phone, MapPin, ExternalLink } from 'lucide-react';
import ProductCard from '../components/ProductCard';

const BusinessProfilePage: React.FC = () => {
    const { businessId } = useParams<{ businessId: string }>();

    const business = storage.getBusinesses().find(b => b.id === businessId);
    // This assumes seller ID can match business ID for business-listed products.
    // In a real app, a user would be linked to a business.
    const businessProducts = storage.getProducts().filter(p => p.seller.businessId === businessId); 

    if (!business) {
        return (
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
                <h1 className="text-3xl font-bold">Business not found</h1>
            </div>
        );
    }

    return (
        <div className="bg-background-light dark:bg-background-dark">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
                {/* Header */}
                <div className="flex flex-col md:flex-row items-center gap-8 bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 mb-12">
                    <img src={business.logoUrl} alt={`${business.name} logo`} className="w-32 h-32 object-cover rounded-full border-4 border-accent" />
                    <div className="text-center md:text-left">
                        <h1 className="text-4xl font-serif font-bold text-primary-light dark:text-primary-dark">{business.name}</h1>
                        <p className="mt-2 text-lg text-secondary-light dark:text-secondary-dark">{business.description}</p>
                        <div className="mt-4 flex flex-wrap justify-center md:justify-start gap-x-4 gap-y-2">
                             <span className="inline-flex items-center bg-gray-200 dark:bg-gray-700 rounded-full px-3 py-1 text-sm font-semibold">
                                <MapPin size={14} className="mr-1.5" /> {business.state}
                            </span>
                            {business.category.map(cat => (
                                <span key={cat} className="inline-block bg-gray-200 dark:bg-gray-700 rounded-full px-3 py-1 text-sm font-semibold">{cat}</span>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Main Content */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                    {/* Items for Sale */}
                    <div className="lg:col-span-2">
                        <h2 className="text-2xl font-semibold mb-6">Items for Sale</h2>
                        {businessProducts.length > 0 ? (
                            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                                {businessProducts.map(product => (
                                    <ProductCard key={product.id} product={product} />
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-lg">
                                <p className="text-lg text-gray-500">This seller has no items listed yet.</p>
                            </div>
                        )}
                    </div>
                    
                    {/* Contact Info */}
                    <div className="lg:col-span-1">
                        <div className="sticky top-28 bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
                             <h2 className="text-xl font-semibold mb-4">Contact & Connect</h2>
                             <div className="space-y-4">
                                <a
                                    href={`https://instagram.com/${business.instagramHandle}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center justify-center w-full bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 text-white font-bold py-3 px-4 rounded-md text-base hover:opacity-90 transition-opacity"
                                >
                                    <Instagram size={20} className="mr-2" /> Visit Instagram Page
                                </a>
                                 <div className="text-sm space-y-3 pt-4 border-t border-gray-200 dark:border-gray-700">
                                    {business.contact.email && (
                                        <p className="flex items-center"><Mail size={16} className="mr-3 text-accent" /> {business.contact.email}</p>
                                    )}
                                    {business.contact.phone && (
                                        <p className="flex items-center"><Phone size={16} className="mr-3 text-accent" /> {business.contact.phone}</p>
                                    )}
                                    {business.contact.whatsapp && (
                                        <a href={`https://wa.me/${business.contact.whatsapp}`} target="_blank" rel="noopener noreferrer" className="flex items-center hover:text-accent">
                                            <Phone size={16} className="mr-3 text-accent" /> WhatsApp <ExternalLink size={14} className="ml-1"/>
                                        </a>
                                    )}
                                 </div>
                             </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default BusinessProfilePage;