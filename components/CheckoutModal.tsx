
import React, { useState } from 'react';
import { X, Loader2, CheckCircle, CreditCard, Banknote, Truck, Smartphone } from 'lucide-react';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPaymentSuccess: (details: { transactionId: string; paymentMethod: string }) => void;
  amount: number;
}

const CheckoutModal: React.FC<CheckoutModalProps> = ({ isOpen, onClose, onPaymentSuccess, amount }) => {
    const [paymentMethod, setPaymentMethod] = useState('Card');
    const [step, setStep] = useState<'selection' | 'processing' | 'success'>('selection');

    const handlePayment = () => {
        setStep('processing');
        setTimeout(() => {
            setStep('success');
            setTimeout(() => {
                 onPaymentSuccess({
                    transactionId: `DLH-${Math.floor(100000 + Math.random() * 900000)}`,
                    paymentMethod,
                });
            }, 1500);
        }, 2000);
    };
    
    const formatPrice = (price: number) => {
        return new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN' }).format(price);
    };

    if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[70] bg-black bg-opacity-60 flex items-center justify-center p-4" onClick={onClose}>
      <div 
        className="bg-white dark:bg-gray-800 rounded-lg shadow-xl w-full max-w-md p-6 sm:p-8 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 disabled:opacity-50" disabled={step === 'processing'}>
          <X size={24} />
        </button>
        {step === 'selection' && (
            <>
                <h2 className="text-2xl font-serif font-bold text-primary-light dark:text-primary-dark mb-4">Choose Payment Method</h2>
                <div className="space-y-4">
                    <PaymentOption icon={CreditCard} label="Pay with Card (Paystack)" value="Card" selected={paymentMethod} onSelect={setPaymentMethod} />
                    <PaymentOption icon={Banknote} label="Pay with Bank Transfer (Paystack)" value="Bank Transfer" selected={paymentMethod} onSelect={setPaymentMethod} />
                    <PaymentOption icon={Smartphone} label="Pay with USSD" value="USSD" selected={paymentMethod} onSelect={setPaymentMethod} />
                    <PaymentOption icon={Truck} label="Cash on Delivery" value="Cash on Delivery" selected={paymentMethod} onSelect={setPaymentMethod} />
                </div>
                <button
                    onClick={handlePayment}
                    className="mt-6 w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-lg font-medium text-white bg-green-600 hover:bg-green-700 focus:outline-none"
                >
                    Pay {formatPrice(amount)}
                </button>
            </>
        )}
        {step === 'processing' && (
            <div className="text-center py-8">
                <Loader2 className="h-12 w-12 text-accent animate-spin mx-auto" />
                <h3 className="mt-4 text-xl font-semibold">Processing Payment...</h3>
                <p className="text-secondary-light dark:text-secondary-dark mt-1">Please wait, do not close this window.</p>
            </div>
        )}
        {step === 'success' && (
            <div className="text-center py-8">
                <CheckCircle className="h-16 w-16 text-green-500 mx-auto" />
                <h3 className="mt-4 text-2xl font-bold">Payment Successful!</h3>
                <p className="text-secondary-light dark:text-secondary-dark mt-1">Redirecting you to your receipt...</p>
            </div>
        )}
      </div>
    </div>
  );
};

const PaymentOption = ({ icon: Icon, label, value, selected, onSelect }) => (
    <div 
        onClick={() => onSelect(value)}
        className={`flex items-center p-4 border-2 rounded-lg cursor-pointer transition-all ${selected === value ? 'border-accent bg-accent/10' : 'border-gray-300 dark:border-gray-600'}`}
    >
        <Icon className={`h-6 w-6 mr-4 ${selected === value ? 'text-accent' : 'text-gray-500'}`} />
        <span className="font-semibold">{label}</span>
        <div className={`ml-auto h-5 w-5 rounded-full border-2 flex items-center justify-center ${selected === value ? 'border-accent' : 'border-gray-400'}`}>
           {selected === value && <div className="h-2.5 w-2.5 rounded-full bg-accent" />}
        </div>
    </div>
);


export default CheckoutModal;