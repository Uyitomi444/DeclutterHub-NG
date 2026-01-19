
import React from 'react';
import { Download, Users, Package, DollarSign, CreditCard } from 'lucide-react';
// Fix: Renamed USERS to INITIAL_USERS to match the export from constants.
// Fix: Renamed PRODUCTS to INITIAL_PRODUCTS and BUSINESSES to INITIAL_BUSINESSES to match exports from constants.
import { INITIAL_USERS, INITIAL_PRODUCTS, ORDERS, INITIAL_BUSINESSES } from '../../constants';

const StatCard: React.FC<{ title: string; value: string | number; icon: React.ElementType; }> = ({ title, value, icon: Icon }) => (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow border border-gray-200 dark:border-gray-700">
        <div className="flex items-center">
            <div className="p-3 rounded-full bg-accent/10 mr-4">
                <Icon className="h-6 w-6 text-accent" />
            </div>
            <div>
                <p className="text-sm font-medium text-secondary-light dark:text-secondary-dark">{title}</p>
                <p className="text-2xl font-bold text-primary-light dark:text-primary-dark">{value}</p>
            </div>
        </div>
    </div>
);


const ReportsPage: React.FC = () => {
    const totalRevenue = ORDERS.reduce((sum, order) => sum + (order.status === 'Completed' ? order.amount : 0), 0);
    const totalCommission = ORDERS.reduce((sum, order) => sum + (order.status === 'Completed' ? order.commission : 0), 0);
    const formatPrice = (price: number) => new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN' }).format(price);

    return (
        <div>
            <div className="flex justify-between items-center mb-8">
                 <h1 className="text-3xl font-bold font-serif text-primary-light dark:text-primary-dark">Reports & Analytics</h1>
                 <button className="inline-flex items-center bg-accent text-primary-light font-bold py-2 px-4 rounded-md text-sm hover:bg-accent-hover transition-colors">
                     <Download size={16} className="mr-2" />
                     Export Report
                 </button>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {/* Fix: Renamed USERS to INITIAL_USERS to match the import. */}
                <StatCard title="Total Users" value={INITIAL_USERS.length} icon={Users} />
                {/* Fix: Renamed PRODUCTS to INITIAL_PRODUCTS to match export from constants. */}
                <StatCard title="Total Listings" value={INITIAL_PRODUCTS.length} icon={Package} />
                {/* Fix: Renamed BUSINESSES to INITIAL_BUSINESSES to match export from constants. */}
                <StatCard title="Total Businesses" value={INITIAL_BUSINESSES.length} icon={CreditCard} />
                <StatCard title="Total Revenue" value={formatPrice(totalRevenue)} icon={DollarSign} />
            </div>
            
            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Weekly Sales Chart */}
                 <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow border border-gray-200 dark:border-gray-700">
                    <h2 className="text-xl font-semibold mb-4">Weekly Sales</h2>
                    <div className="h-64 flex items-end justify-around">
                        {/* Mock chart */}
                        <div className="w-8 bg-accent/20 rounded-t-lg" style={{ height: '60%' }}></div>
                        <div className="w-8 bg-accent/40 rounded-t-lg" style={{ height: '80%' }}></div>
                        <div className="w-8 bg-accent/60 rounded-t-lg" style={{ height: '50%' }}></div>
                        <div className="w-8 bg-accent/80 rounded-t-lg" style={{ height: '90%' }}></div>
                        <div className="w-8 bg-accent rounded-t-lg" style={{ height: '75%' }}></div>
                    </div>
                 </div>
                 
                 {/* Commission by Seller Type */}
                 <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow border border-gray-200 dark:border-gray-700">
                    <h2 className="text-xl font-semibold mb-4">Commission by Seller Type</h2>
                    <div className="space-y-4">
                        <div>
                            <p className="flex justify-between text-sm"><span>Individual Sellers</span> <strong>{formatPrice(125000)}</strong></p>
                            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
                                <div className="bg-accent h-2.5 rounded-full" style={{ width: '70%' }}></div>
                            </div>
                        </div>
                         <div>
                            <p className="flex justify-between text-sm"><span>Businesses</span> <strong>{formatPrice(55000)}</strong></p>
                            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
                                <div className="bg-blue-500 h-2.5 rounded-full" style={{ width: '30%' }}></div>
                            </div>
                        </div>
                    </div>
                 </div>
            </div>

        </div>
    );
};

export default ReportsPage;