
import React, { useState, useEffect } from 'react';
import { Building, PlusCircle } from 'lucide-react';
import BusinessCard from './BusinessCard';
import RegisterBusinessModal from './RegisterBusinessModal';
import * as storage from '../services/storageService';
import { Business } from '../types';

const RegisteredAgents: React.FC = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [businesses, setBusinesses] = useState<Business[]>([]);

    useEffect(() => {
        setBusinesses(storage.getBusinesses());
    }, []);

    const handleBusinessRegistered = (newBusiness: Business) => {
        setBusinesses(prev => [...prev, newBusiness]);
    };

    return (
        <>
            <div className="flex justify-between items-center mb-6">
                 <h3 className="text-xl font-semibold text-primary-light dark:text-primary-dark">Declutter Agents Directory</h3>
                 <button onClick={() => setIsModalOpen(true)} className="flex items-center text-sm font-medium text-accent hover:underline">
                    <PlusCircle className="mr-1 h-4 w-4" /> Register Your Business
                 </button>
            </div>

            {businesses.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {businesses.filter(b => b.status === 'Verified').map(business => (
                        <BusinessCard key={business.id} business={business} />
                    ))}
                </div>
            ) : (
                <div className="text-center py-12 border-2 border-dashed rounded-lg">
                    <Building className="mx-auto h-12 w-12 text-gray-400" />
                    <h3 className="mt-2 text-xl font-medium text-primary-light dark:text-primary-dark">No Agents Yet</h3>
                    <p className="mt-1 text-sm text-secondary-light dark:text-secondary-dark">Be the first to register your declutter business!</p>
                </div>
            )}
            
            <RegisterBusinessModal 
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onBusinessRegistered={handleBusinessRegistered}
            />
        </>
    );
};

export default RegisteredAgents;
