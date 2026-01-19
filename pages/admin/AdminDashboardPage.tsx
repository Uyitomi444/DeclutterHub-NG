
import React from 'react';
import { Users, Package, DollarSign, CreditCard } from 'lucide-react';
// Fix: Renamed USERS to INITIAL_USERS to match the export from constants.
// Fix: Renamed PRODUCTS to INITIAL_PRODUCTS to match export from constants.
import { INITIAL_USERS, INITIAL_PRODUCTS, ORDERS } from '../../constants';

// Fix: Add explicit prop types to StatCard to resolve type inference issue with the 'key' prop.
type StatCardProps = {
    title: string;
    value: string | number;
    icon: React.ElementType;
    color: string;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, icon: Icon, color }) => (
    <div className="bg-background-light dark:bg-background-dark p-6 rounded-lg shadow-md border border-gray-200 dark:border-gray-700 flex items-center">
        <div className={`p-3 rounded-full mr-4 ${color}`}>
            <Icon className="h-6 w-6 text-white" />
        </div>
        <div>
            <p className="text-sm font-medium text-secondary-light dark:text-secondary-dark">{title}</p>
            <p className="text-2xl font-bold text-primary-light dark:text-primary-dark">{value}</p>
        </div>
    </div>
);

const AdminDashboardPage: React.FC = () => {
    const totalRevenue = ORDERS.reduce((sum, order) => sum + (order.status === 'Completed' ? order.amount : 0), 0);
    const totalCommission = ORDERS.reduce((sum, order) => sum + (order.status === 'Completed' ? order.commission : 0), 0);
    const formatPrice = (price: number) => {
        return new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN', notation: 'compact' }).format(price);
    };

    const stats: StatCardProps[] = [
        // Fix: Renamed USERS to INITIAL_USERS to match the import.
        { title: 'Total Users', value: INITIAL_USERS.length, icon: Users, color: 'bg-blue-500' },
        // Fix: Renamed PRODUCTS to INITIAL_PRODUCTS to match export from constants.
        { title: 'Total Products', value: INITIAL_PRODUCTS.length, icon: Package, color: 'bg-purple-500' },
        { title: 'Total Revenue', value: formatPrice(totalRevenue), icon: DollarSign, color: 'bg-green-500' },
        { title: 'Commission Earned', value: formatPrice(totalCommission), icon: CreditCard, color: 'bg-yellow-500' },
    ];

    return (
        <div>
            <h1 className="text-3xl font-bold font-serif text-primary-light dark:text-primary-dark mb-8">Dashboard Overview</h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {/* Fix: Pass props explicitly to avoid spreading the 'key' prop and causing a type error. */}
                {stats.map(stat => (
                    <StatCard key={stat.title} title={stat.title} value={stat.value} icon={stat.icon} color={stat.color} />
                ))}
            </div>
            {/* You could add charts or recent activity feeds here */}
        </div>
    );
};

export default AdminDashboardPage;