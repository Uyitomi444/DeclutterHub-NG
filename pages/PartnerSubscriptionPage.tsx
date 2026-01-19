import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import * as storage from '../services/storageService';
import { Business } from '../types';
import { PARTNER_SUBSCRIPTION_FEE } from '../constants';
import { NotificationContext } from '../contexts/NotificationContext';
import { CreditCard, ShieldCheck, WalletCards, DollarSign, CheckCircle } from 'lucide-react';

const PartnerSubscriptionPage: React.FC = () => {
    const { businessId } = useParams<{ businessId: string }>();
    const navigate = useNavigate();
    const { addNotification } = useContext(NotificationContext);
    const [business, setBusiness] = useState<Business | undefined>(undefined);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        if (businessId) {
            const foundBusiness = storage.getBusinesses().find(b => b.id === businessId);
            if (foundBusiness) {
                setBusiness(foundBusiness);
            } else {
                addNotification({ message: 'Business not found.', type: 'error' });
                navigate('/declutter-partners');
            }
        }
    }, [businessId, navigate, addNotification]);

    const handlePayment = () => {
        if (!businessId) return;
        setIsLoading(true);
        // Simulate payment processing
        setTimeout(() => {
            const success = storage.activatePartnerSubscription(businessId);
            if (success) {
                addNotification({ message: 'Payment successful! Your business is now active.', type: 'success' });
                navigate('/declutter-partners');
            } else {
                addNotification({ message: 'Payment failed. Please try again.', type: 'error' });
            }
            setIsLoading(false);
        }, 2000);
    };

    const formatPrice = (price: number) => {
        return new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN' }).format(price);
    };

    if (!business) {
        return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
    }

    return (
        <div className="bg-background-light dark:bg-background-dark min-h-screen flex items-center justify-center py-12 px-4">
            <div className="max-w-md w-full bg-white dark:bg-gray-800 p-8 rounded-xl shadow-2xl border border-gray-200 dark:border-gray-700">
                <div className="text-center">
                    <h1 className="text-3xl font-serif font-bold text-primary-light dark:text-primary-dark">Partner Subscription</h1>
                    <p className="mt-2 text-secondary-light dark:text-secondary-dark">Activate your business profile for <span className="font-bold">{business.name}</span>.</p>
                </div>

                <div className="my-8 p-6 bg-gray-50 dark:bg-gray-900 rounded-lg text-center">
                    <p className="text-secondary-light dark:text-secondary-dark">Monthly Fee</p>
                    <p className="text-4xl font-bold text-primary-light dark:text-primary-dark">{formatPrice(PARTNER_SUBSCRIPTION_FEE)}</p>
                    <p className="text-xs text-secondary-light dark:text-secondary-dark mt-1">Billed every 30 days. Cancel anytime.</p>
                </div>

                <div className="space-y-4">
                    <button
                        onClick={handlePayment}
                        disabled={isLoading}
                        className="pay-btn w-full justify-center"
                    >
                        <span className="icon-container">
                            <CreditCard className="icon default-icon" />
                            <WalletCards className="icon wallet-icon" />
                            <CreditCard className="icon card-icon" />
                            <DollarSign className="icon payment-icon" />
                            <DollarSign className="icon dollar-icon" />
                            <CheckCircle className="icon check-icon" />
                        </span>
                        <span className="btn-text">{isLoading ? 'Processing...' : `Pay ${formatPrice(PARTNER_SUBSCRIPTION_FEE)}`}</span>
                    </button>
                    <div className="flex items-center justify-center text-xs text-gray-500 gap-2">
                        <ShieldCheck size={14} /> Secure Payment via Paystack (Simulation)
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PartnerSubscriptionPage;