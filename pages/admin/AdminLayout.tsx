import React from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Users, Package, CreditCard, Settings, BarChart, Building, MessageSquare, ShieldAlert, AlertTriangle } from 'lucide-react';
import Dock from '../../components/animations/Dock';

const AdminLayout: React.FC = () => {
    const navigate = useNavigate();

    const navLinks = [
        { to: '/admin', text: 'Dashboard', icon: <LayoutDashboard size={24}/>, end: true },
        { to: '/admin/users', text: 'Users', icon: <Users size={24}/> },
        { to: '/admin/businesses', text: 'Businesses', icon: <Building size={24}/> },
        { to: '/admin/products', text: 'Products', icon: <Package size={24}/> },
        { to: '/admin/transactions', text: 'Transactions', icon: <CreditCard size={24}/> },
        { to: '/admin/disputes', text: 'Disputes', icon: <ShieldAlert size={24}/> },
        { to: '/admin/item-reports', text: 'Reports', icon: <AlertTriangle size={24}/> },
        { to: '/admin/reports', text: 'Analytics', icon: <BarChart size={24}/> },
        { to: '/admin/chat-logs', text: 'Chats', icon: <MessageSquare size={24}/> },
        { to: '/admin/settings', text: 'Settings', icon: <Settings size={24}/> },
    ];

    const dockItems = navLinks.map(link => ({
        icon: link.icon,
        label: link.text,
        onClick: () => navigate(link.to)
    }));

    return (
        <div className="min-h-screen bg-gray-100 dark:bg-gray-900">
            <div className="fixed bottom-0 left-0 right-0 z-50 flex justify-center">
                 <Dock 
                    items={dockItems}
                    magnification={80}
                    distance={150}
                    baseItemSize={48}
                    panelHeight={64}
                 />
            </div>
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10 pb-32">
                 <main className="flex-1">
                    <div className="p-6 sm:p-8 bg-white dark:bg-gray-800 rounded-lg shadow-md border border-gray-200 dark:border-gray-700 min-h-[60vh]">
                       <Outlet />
                    </div>
                </main>
            </div>
        </div>
    );
};

export default AdminLayout;