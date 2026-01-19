
import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Building, UploadCloud } from 'lucide-react';
import { CATEGORIES, NIGERIAN_STATES } from '../constants';
import { NotificationContext } from '../contexts/NotificationContext';
import { AuthContext } from '../contexts/AuthContext';
import * as storage from '../services/storageService';

const RegisterBusinessPage: React.FC = () => {
    const { addNotification } = useContext(NotificationContext);
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();
    const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
    const [formData, setFormData] = useState({
        businessName: '',
        instagramHandle: '',
        description: '',
        state: NIGERIAN_STATES[0],
        contactEmail: '',
        logoUrl: 'https://images.unsplash.com/photo-1556740738-b6a63e27c4df?q=80&w=1740&auto=format&fit=crop' // placeholder
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleCategoryChange = (categoryName: string) => {
        setSelectedCategories(prev =>
            prev.includes(categoryName)
                ? prev.filter(c => c !== categoryName)
                : [...prev, categoryName]
        );
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        
        if (!user) {
            addNotification({ message: 'You must be logged in to register a business.', type: 'error' });
            return;
        }

        if (selectedCategories.length === 0) {
            addNotification({ message: 'Please select at least one business category.', type: 'error' });
            return;
        }

        const newBusinessData = {
            name: formData.businessName,
            instagramHandle: formData.instagramHandle,
            category: selectedCategories,
            description: formData.description,
            contact: { email: formData.contactEmail },
            state: formData.state,
            logoUrl: formData.logoUrl,
            ownerId: user.id,
        };

        const newBusiness = storage.addBusiness(newBusinessData);

        addNotification({
            message: "Business details saved! Proceed to payment.",
            type: 'info'
        });
        navigate(`/partner-subscription/${newBusiness.id}`);
    };

  return (
    <div className="relative min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-background-light dark:bg-background-dark">
      <div className="absolute inset-0 bg-cover bg-center opacity-10" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?q=80&w=1587&auto=format&fit=crop')" }}></div>

      <div className="relative max-w-2xl w-full space-y-8 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm p-10 rounded-xl shadow-2xl my-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-serif font-bold text-primary-light dark:text-primary-dark">
            Become a Declutter Partner
          </h2>
          <p className="mt-2 text-center text-sm text-secondary-light dark:text-secondary-dark">
            Register your business and reach a wider audience on DeclutterHub NG.
          </p>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="businessName" className="block text-sm font-medium">Business / Instagram Name</label>
                  <input type="text" id="businessName" name="businessName" value={formData.businessName} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-md" />
                </div>
                <div>
                  <label htmlFor="instagramHandle" className="block text-sm font-medium">Instagram Handle</label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-500">@</span>
                    <input type="text" id="instagramHandle" name="instagramHandle" value={formData.instagramHandle} onChange={handleChange} placeholder="yourhandle" required className="mt-1 block w-full pl-8 pr-3 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-md" />
                  </div>
                </div>
          </div>
          <div>
            <label htmlFor="description" className="block text-sm font-medium">Description / Bio</label>
            <textarea id="description" name="description" value={formData.description} onChange={handleChange} rows={3} required placeholder="Tell us about your business..." className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-md"></textarea>
          </div>
          <div>
            <label className="block text-sm font-medium">Business Categories (select up to 3)</label>
            <div className="mt-2 grid grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-2">
                {CATEGORIES.map(cat => (
                    <div key={cat.slug} className="flex items-center">
                        <input
                            id={cat.slug}
                            name="category"
                            type="checkbox"
                            checked={selectedCategories.includes(cat.name)}
                            onChange={() => handleCategoryChange(cat.name)}
                            disabled={selectedCategories.length >= 3 && !selectedCategories.includes(cat.name)}
                            className="h-4 w-4 rounded border-gray-300 text-accent focus:ring-accent"
                        />
                        <label htmlFor={cat.slug} className="ml-2 block text-sm text-gray-900 dark:text-gray-200">
                            {cat.name}
                        </label>
                    </div>
                ))}
            </div>
          </div>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <div>
                <label htmlFor="state" className="block text-sm font-medium">State</label>
                <select id="state" name="state" value={formData.state} onChange={handleChange} required className="mt-1 block w-full pl-3 pr-10 py-2 text-base bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 rounded-md">
                    {NIGERIAN_STATES.map(state => <option key={state} value={state}>{state}</option>)}
                </select>
            </div>
             <div>
              <label htmlFor="contactEmail" className="block text-sm font-medium">Contact Email</label>
              <input type="email" id="contactEmail" name="contactEmail" value={formData.contactEmail} onChange={handleChange} required placeholder="Enter your business contact email" className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-md" />
            </div>
          </div>
           <div>
              <label className="block text-sm font-medium">Business Logo or Profile Image</label>
              <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 dark:border-gray-600 border-dashed rounded-md">
                  <div className="space-y-1 text-center">
                       <UploadCloud className="mx-auto h-12 w-12 text-gray-400" />
                      <div className="flex text-sm text-gray-600 dark:text-gray-400">
                          <label htmlFor="logo-upload" className="relative cursor-pointer bg-white dark:bg-gray-800 rounded-md font-medium text-accent hover:text-accent-hover">
                              <span>Upload an image</span>
                              <input id="logo-upload" name="logo-upload" type="file" className="sr-only" accept="image/*" />
                          </label>
                      </div>
                      <p className="text-xs text-gray-500">PNG, JPG, GIF up to 10MB</p>
                  </div>
              </div>
          </div>
          <div>
            <button
              type="submit"
              className="group relative w-full flex justify-center items-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-primary-light bg-accent hover:bg-accent-hover focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-500 transition-colors"
            >
              <Building className="mr-2 h-5 w-5" />
              Proceed to Subscription
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RegisterBusinessPage;