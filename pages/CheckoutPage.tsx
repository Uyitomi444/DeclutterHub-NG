
import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
// Fix: Renamed PRODUCTS to INITIAL_PRODUCTS to match export from constants.
import { INITIAL_PRODUCTS, ORDERS, COMMISSION_RATE } from '../constants';
import { Product } from '../types';
import { AuthContext } from '../contexts/AuthContext';
import { NotificationContext } from '../contexts/NotificationContext';
import BuyerProtectionModal from '../components/BuyerProtectionModal';
import CheckoutModal from '../components/CheckoutModal';

const CheckoutPage: React.FC = () => {
  const { productId } = useParams<{ productId: string }>();
  const { user } = useContext(AuthContext);
  const { addNotification } = useContext(NotificationContext);
  const navigate = useNavigate();
  
  const [product, setProduct] = useState<Product | undefined>(undefined);
  const [step, setStep] = useState(1); // 1: Review, 2: Agreement, 3: Payment, 4: Receipt
  const [hasAgreed, setHasAgreed] = useState(false);
  const [isProtectionModalOpen, setProtectionModalOpen] = useState(false);
  const [isCheckoutModalOpen, setCheckoutModalOpen] = useState(false);

  useEffect(() => {
    // Fix: Renamed PRODUCTS to INITIAL_PRODUCTS to match export from constants.
    const foundProduct = INITIAL_PRODUCTS.find(p => p.id === productId);
    if (!foundProduct || foundProduct.seller.id === user?.id) {
      addNotification({ message: 'Invalid product for checkout.', type: 'error' });
      navigate('/marketplace');
    }
    setProduct(foundProduct);
  }, [productId, navigate, user, addNotification]);
  
  const handleProceed = () => {
    if (!hasAgreed) {
        setProtectionModalOpen(true);
    } else {
        setStep(3);
        setCheckoutModalOpen(true);
    }
  };

  const handleAgreement = () => {
    setHasAgreed(true);
    setProtectionModalOpen(false);
    setStep(2);
    addNotification({ message: 'Policy accepted. You can now proceed to payment.', type: 'info' });
  };
  
  const handlePaymentSuccess = (details: { transactionId: string; paymentMethod: string }) => {
    if (!product || !user) return;
    
    const newOrder = {
        id: `ord${ORDERS.length + 1}`,
        productId: product.id,
        productName: product.name,
        productImage: product.images[0],
        buyerId: user.id,
        sellerId: product.seller.id,
        sellerName: product.seller.name,
        sellerType: 'Individual', // Mock
        amount: product.price,
        commission: product.price * COMMISSION_RATE,
        status: 'In Escrow',
        date: new Date().toISOString().split('T')[0],
        transactionId: details.transactionId,
        paymentMethod: details.paymentMethod,
    };
    ORDERS.push(newOrder as any); // Simulate adding to DB
    
    setCheckoutModalOpen(false);
    setStep(4);
    navigate('/payment-success', { state: { order: newOrder } });
  };

  if (!product) {
    return <div className="min-h-screen flex items-center justify-center">Loading product details...</div>;
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN' }).format(price);
  };
  
  const commission = product.price * COMMISSION_RATE;

  return (
    <>
      <BuyerProtectionModal isOpen={isProtectionModalOpen} onClose={() => setProtectionModalOpen(false)} onAgree={handleAgreement} />
      <CheckoutModal isOpen={isCheckoutModalOpen} onClose={() => setCheckoutModalOpen(false)} onPaymentSuccess={handlePaymentSuccess} amount={product.price} />
      <div className="bg-background-light dark:bg-background-dark min-h-screen py-12 sm:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-4xl font-serif font-bold text-center mb-4 text-primary-light dark:text-primary-dark">Checkout</h1>
          
          {/* Progress Tracker */}
          <div className="max-w-2xl mx-auto mb-10">
            <ol className="flex items-center w-full">
                <ProgressStep num={1} label="Review" active={step >= 1} />
                <ProgressStep num={2} label="Agreement" active={step >= 2} />
                <ProgressStep num={3} label="Payment" active={step >= 3} />
                <ProgressStep num={4} label="Receipt" active={step >= 4} isLast />
            </ol>
          </div>

          <div className="max-w-2xl mx-auto bg-white dark:bg-gray-800 p-8 rounded-lg shadow-xl border border-gray-200 dark:border-gray-700">
            <h2 className="text-2xl font-semibold mb-6 text-primary-light dark:text-primary-dark">Order Summary</h2>
            <div className="flex items-center space-x-6">
              <img src={product.images[0]} alt={product.name} className="w-28 h-28 object-cover rounded-lg" />
              <div>
                <h3 className="text-xl font-bold text-primary-light dark:text-primary-dark">{product.name}</h3>
                <p className="text-sm text-secondary-light dark:text-secondary-dark">Sold by {product.seller.name}</p>
                <p className="text-lg font-bold mt-2 text-primary-light dark:text-primary-dark">{formatPrice(product.price)}</p>
              </div>
            </div>
            <div className="mt-6 border-t border-gray-200 dark:border-gray-700 pt-6 space-y-3">
              <div className="flex justify-between text-secondary-light dark:text-secondary-dark"><span>Price</span><span>{formatPrice(product.price)}</span></div>
              <div className="flex justify-between text-secondary-light dark:text-secondary-dark"><span>Commission (Included)</span><span>{formatPrice(commission)}</span></div>
              <div className="flex justify-between text-lg font-bold text-primary-light dark:text-primary-dark pt-3 border-t border-gray-200 dark:border-gray-700">
                <span>Total</span>
                <span>{formatPrice(product.price)}</span>
              </div>
            </div>
             <div className="mt-8">
                <button
                    onClick={handleProceed}
                    className="w-full bg-accent text-primary-light font-bold py-3 px-6 rounded-md text-lg hover:bg-accent-hover transition-colors flex items-center justify-center"
                >
                    {hasAgreed ? 'Proceed to Payment' : 'Accept Policy & Proceed'}
                </button>
                 <div className="mt-4 text-center">
                    <Link to={`/product/${productId}`} className="text-sm text-accent hover:underline">
                        Cancel and return to product
                    </Link>
                </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

const ProgressStep = ({ num, label, active, isLast = false }) => (
    <li className={`flex w-full items-center ${!isLast ? "after:content-[''] after:w-full after:h-1 after:border-b after:border-4 after:inline-block" : ""} ${active ? 'text-accent after:border-accent' : 'text-gray-400 dark:text-gray-500 after:border-gray-100 dark:after:border-gray-700'}`}>
        <span className={`flex items-center justify-center w-10 h-10 rounded-full lg:h-12 lg:w-12 shrink-0 ${active ? 'bg-accent text-primary-light' : 'bg-gray-100 dark:bg-gray-700'}`}>
           <span className="font-bold">{num}</span>
        </span>
    </li>
);

export default CheckoutPage;