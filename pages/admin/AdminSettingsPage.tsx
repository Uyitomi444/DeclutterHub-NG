import React, { useState } from 'react';
import { Save } from 'lucide-react';
import { COMMISSION_RATE } from '../../constants';

const AdminSettingsPage: React.FC = () => {
    const [individualRate, setIndividualRate] = useState(COMMISSION_RATE * 100);
    const [businessRate, setBusinessRate] = useState(5.0);
    const [isMaintenance, setIsMaintenance] = useState(false);

    const handleSave = () => {
        // Mock save action
        console.log({ individualRate, businessRate, isMaintenance });
        // In a real app, you'd show a success notification
    };

    return (
        <div>
            <h1 className="text-3xl font-bold font-serif text-primary-light dark:text-primary-dark mb-8">Admin Settings</h1>
            
            <div className="space-y-10">
                {/* Commission Settings */}
                <section className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow border border-gray-200 dark:border-gray-700">
                    <h2 className="text-xl font-semibold border-b border-gray-200 dark:border-gray-700 pb-4 mb-4">Commission Settings</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label htmlFor="individualRate" className="block text-sm font-medium text-secondary-light dark:text-secondary-dark">Individual Seller Rate (%)</label>
                            <input
                                type="number"
                                id="individualRate"
                                value={individualRate}
                                onChange={(e) => setIndividualRate(parseFloat(e.target.value))}
                                className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md"
                                step="0.1"
                            />
                        </div>
                        <div>
                            <label htmlFor="businessRate" className="block text-sm font-medium text-secondary-light dark:text-secondary-dark">Verified Business Rate (%)</label>
                            <input
                                type="number"
                                id="businessRate"
                                value={businessRate}
                                onChange={(e) => setBusinessRate(parseFloat(e.target.value))}
                                className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md"
                                step="0.1"
                            />
                        </div>
                    </div>
                     <p className="text-xs text-gray-500 mt-4">Set the global commission rates. Specific users can have custom rates assigned in their profile.</p>
                </section>

                {/* Maintenance Mode */}
                <section className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow border border-gray-200 dark:border-gray-700">
                    <h2 className="text-xl font-semibold border-b border-gray-200 dark:border-gray-700 pb-4 mb-4">Site Settings</h2>
                    <div className="flex items-center justify-between">
                        <div>
                            <h3 className="font-medium">Maintenance Mode</h3>
                            <p className="text-sm text-secondary-light dark:text-secondary-dark">Temporarily disable public access to the site for updates.</p>
                        </div>
                        <label htmlFor="maintenance-toggle" className="inline-flex relative items-center cursor-pointer">
                            <input type="checkbox" checked={isMaintenance} onChange={() => setIsMaintenance(!isMaintenance)} id="maintenance-toggle" className="sr-only peer" />
                            <div className="w-11 h-6 bg-gray-200 rounded-full peer dark:bg-gray-700 peer-focus:ring-4 peer-focus:ring-accent/50 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-accent"></div>
                        </label>
                    </div>
                </section>
                
                <div className="flex justify-end">
                     <button 
                        onClick={handleSave}
                        className="inline-flex items-center bg-accent text-primary-light font-bold py-2 px-6 rounded-md text-base hover:bg-accent-hover transition-colors">
                         <Save size={18} className="mr-2" />
                         Save All Settings
                     </button>
                </div>
            </div>
        </div>
    );
};

export default AdminSettingsPage;
