
import React, { useState, useContext } from 'react';
import { X, Building } from 'lucide-react';
import { CATEGORIES, NIGERIAN_STATES } from '../constants';
import { NotificationContext } from '../contexts/NotificationContext';
import * as storage from '../services/storageService';
import { Business } from '../types';
import { AuthContext } from '../contexts/AuthContext';

interface RegisterBusinessModalProps {
  isOpen: boolean;
  onClose: () => void;
  onBusinessRegistered: (business: Business) => void;
}

const RegisterBusinessModal: React.FC<RegisterBusinessModalProps> = ({ isOpen, onClose, onBusinessRegistered }) => {
    const { addNotification } = useContext(NotificationContext);
    // Fix: Get user from AuthContext to supply the required ownerId.
    const { user } = useContext(AuthContext);
    const [formData, setFormData] = useState({
        name: '',
        instagramHandle: '',
        category: CATEGORIES[0].name,
        description: '',
        contactEmail: '',
        state: NIGERIAN_STATES[0],
        logoUrl: 'https://images.unsplash.com/photo-1556740738-b6a63e27c4df?q=80&w=1740&auto=format&fit=crop' // placeholder
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!user) {
            addNotification({ message: 'You must be logged in to register a business.', type: 'error' });
            return;
        }

        const newBusinessData = {
            name: formData.name,
            instagramHandle: formData.instagramHandle,
            // Fix: The business category needs to be an array of strings.
            category: [formData.category],
            description: formData.description,
            contact: { email: formData.contactEmail },
            state: formData.state,
            logoUrl: formData.logoUrl,
            // Fix: Add the missing 'ownerId' property from the logged-in user.
            ownerId: user.id
        };
        const newBusiness = storage.addBusiness(newBusinessData);
        onBusinessRegistered(newBusiness);
        addNotification({
            message: "Registration submitted! Your application will be reviewed.",
            type: 'success'
        });
        onClose();
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[70] bg-black bg-opacity-60 flex items-center justify-center p-4" onClick={onClose}>
            <div 
                className="bg-white dark:bg-gray-800 rounded-lg shadow-xl w-full max-w-2xl p-6 sm:p-8 relative max-h-[90vh] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
            >
                <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
                    <X size={24} />
                </button>
                <h2 className="text-2xl font-serif font-bold text-primary-light dark:text-primary-dark mb-4">Register Your Business</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium">Business Name</label>
                            <input type="text" id="name" name="name" required value={formData.name} onChange={handleChange} className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md" />
                        </div>
                        <div>
                            <label htmlFor="instagramHandle" className="block text-sm font-medium">Instagram Handle</label>
                            <input type="text" id="instagramHandle" name="instagramHandle" required value={formData.instagramHandle} onChange={handleChange} className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md" />
                        </div>
                    </div>
                    <div>
                        <label htmlFor="description" className="block text-sm font-medium">Description</label>
                        <textarea id="description" name="description" rows={3} required value={formData.description} onChange={handleChange} className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md"></textarea>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label htmlFor="category" className="block text-sm font-medium">Category</label>
                            <select id="category" name="category" required value={formData.category} onChange={handleChange} className="mt-1 block w-full pl-3 pr-10 py-2 text-base bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 rounded-md">
                                {CATEGORIES.map(cat => <option key={cat.slug}>{cat.name}</option>)}
                            </select>
                        </div>
                        <div>
                            <label htmlFor="state" className="block text-sm font-medium">State</label>
                            <select id="state" name="state" required value={formData.state} onChange={handleChange} className="mt-1 block w-full pl-3 pr-10 py-2 text-base bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 rounded-md">
                                {NIGERIAN_STATES.map(state => <option key={state}>{state}</option>)}
                            </select>
                        </div>
                    </div>
                    <div>
                        <label htmlFor="contactEmail" className="block text-sm font-medium">Contact Email</label>
                        <input type="email" id="contactEmail" name="contactEmail" required value={formData.contactEmail} onChange={handleChange} className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md" />
                    </div>
                    <div className="pt-4 flex justify-end gap-3">
                        <button type="button" onClick={onClose} className="py-2 px-4 border rounded-md">Cancel</button>
                        <button type="submit" className="flex items-center gap-2 py-2 px-4 bg-accent text-primary-light rounded-md">
                            <Building size={16}/> Submit for Review
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default RegisterBusinessModal;
