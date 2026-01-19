import React, { useState, useEffect, useContext } from 'react';
import { useParams, Link, useNavigate, useLocation } from 'react-router-dom';
import * as storage from '../services/storageService';
import ProductCard from '../components/ProductCard';
import ProductCardSkeleton from '../components/ProductCardSkeleton';
import { Product } from '../types';
import { AuthContext } from '../contexts/AuthContext';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Thumbs, FreeMode } from 'swiper/modules';
import { Heart, Flag, LogIn, MapPin, MessageSquare, Shield } from 'lucide-react';
import DeliveryDiscussionModal from '../components/DeliveryDiscussionModal';
import ReportItemModal from '../components/ReportItemModal';
// Fix: Import CHATS constant from constants file instead of trying to access it via storage service.
import { CHATS } from '../constants';

const ProductPageSkeleton: React.FC = () => (
  <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 animate-pulse">
      <div>
        <div className="w-full h-[400px] bg-gray-300 dark:bg-gray-700 rounded-lg"></div>
        <div className="flex space-x-2 mt-4">
            <div className="w-20 h-20 bg-gray-300 dark:bg-gray-700 rounded"></div>
            <div className="w-20 h-20 bg-gray-300 dark:bg-gray-700 rounded"></div>
            <div className="w-20 h-20 bg-gray-300 dark:bg-gray-700 rounded"></div>
        </div>
      </div>
      <div className="flex flex-col justify-center">
        <div className="h-4 w-1/4 bg-gray-300 dark:bg-gray-700 rounded mb-2"></div>
        <div className="h-10 w-3/4 bg-gray-300 dark:bg-gray-700 rounded mb-4"></div>
        <div className="h-8 w-1/3 bg-gray-300 dark:bg-gray-700 rounded mb-6"></div>
        <div className="space-y-3">
          <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded"></div>
          <div className="h-4 w-5/6 bg-gray-300 dark:bg-gray-700 rounded"></div>
        </div>
        <div className="mt-8">
           <div className="h-12 w-full sm:w-48 bg-gray-300 dark:bg-gray-700 rounded-md"></div>
        </div>
      </div>
    </div>
  </div>
);

const ProductPage: React.FC = () => {
  const { productId } = useParams<{ productId: string }>();
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const [product, setProduct] = useState<Product | undefined>(undefined);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [thumbsSwiper, setThumbsSwiper] = useState(null);
  const [isDiscussionModalOpen, setDiscussionModalOpen] = useState(false);
  const [isInWishlist, setIsInWishlist] = useState(false);
  const [isReportModalOpen, setReportModalOpen] = useState(false);

  useEffect(() => {
    setLoading(true);
    window.scrollTo(0, 0);
    const timer = setTimeout(() => {
      const foundProduct = storage.getProductById(productId!);
      setProduct(foundProduct);

      if (foundProduct) {
        if (user) {
          setIsInWishlist(storage.isProductInWishlist(user.id, foundProduct.id));
        }
        const allProducts = storage.getProducts();
        const foundRelated = allProducts.filter(
          p => p.category === foundProduct.category && p.id !== foundProduct.id
        ).slice(0, 4);
        setRelatedProducts(foundRelated);
      }
      
      setLoading(false);
    }, 1200);

    return () => clearTimeout(timer);
  }, [productId, user]);
  
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN' }).format(price);
  };
  
  const handleMessageSeller = () => {
    if (!user || !product) return;
    setDiscussionModalOpen(true);
  };
  
  const handleAgreeAndChat = () => {
     if (!user || !product) return;
    // Mock logic to find or create a chat
    // Fix: Use imported CHATS constant directly.
    let chat = CHATS.find(c => c.productId === product.id && c.buyerId === user.id);
    if (!chat) {
        // Create a new chat if one doesn't exist (mock)
        // Fix: Use imported CHATS constant directly.
        const newChatId = `chat${CHATS.length + 1}`;
        chat = { id: newChatId, productId: product.id, buyerId: user.id, sellerId: product.seller.id, lastMessage: '', timestamp: new Date().toISOString(), productName: product.name, productImage: product.images[0] };
        // Fix: Use imported CHATS constant directly to push new chat.
        CHATS.push(chat);
    }
    navigate(`/messages/${chat.id}`);
  };

  const handleToggleWishlist = () => {
    if (!user || !product) return;
    if (isInWishlist) {
        storage.removeFromWishlist(user.id, product.id);
    } else {
        storage.addToWishlist(user.id, product.id);
    }
    setIsInWishlist(!isInWishlist);
  };

  if (loading) {
    return (
      <div className="bg-background-light dark:bg-background-dark">
        <ProductPageSkeleton />
         <section className="py-16 sm:py-24 bg-white dark:bg-gray-900">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-center mb-8 text-primary-light dark:text-primary-dark">You might also like...</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
               {Array.from({ length: 4 }).map((_, index) => <ProductCardSkeleton key={index} />)}
            </div>
          </div>
        </section>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h1 className="text-3xl font-bold">Product not found</h1>
      </div>
    );
  }

  const isOwnProduct = user?.id === product.seller.id;

  return (
    <>
    <DeliveryDiscussionModal 
        isOpen={isDiscussionModalOpen} 
        onClose={() => setDiscussionModalOpen(false)}
        onAgree={handleAgreeAndChat}
    />
    {product && <ReportItemModal 
        isOpen={isReportModalOpen} 
        onClose={() => setReportModalOpen(false)}
        product={product}
    />}
    <div className="bg-background-light dark:bg-background-dark">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          <div>
            <Swiper
              modules={[Navigation, Thumbs, FreeMode]}
              spaceBetween={10}
              navigation={true}
              thumbs={{ swiper: thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null }}
              className="mySwiper2 rounded-lg shadow-lg"
            >
              {product.images.map((img, index) => (
                <SwiperSlide key={index}>
                  <img src={img} alt={`${product.name} image ${index + 1}`} className="w-full h-auto object-cover aspect-square" />
                </SwiperSlide>
              ))}
            </Swiper>
            <Swiper
              onSwiper={setThumbsSwiper}
              spaceBetween={10}
              slidesPerView={4}
              freeMode={true}
              watchSlidesProgress={true}
              modules={[FreeMode, Navigation, Thumbs]}
              className="mySwiper mt-4"
            >
              {product.images.map((img, index) => (
                <SwiperSlide key={index} className="cursor-pointer">
                  <img src={img} alt={`thumbnail ${index + 1}`} className="w-full h-auto object-cover rounded-md aspect-square" />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
          <div className="flex flex-col justify-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-accent">{product.category}</p>
            <h1 className="text-3xl sm:text-4xl font-serif font-bold mt-2 text-primary-light dark:text-primary-dark">{product.name}</h1>
            <p className="mt-4 text-2xl font-bold text-primary-light dark:text-primary-dark">{formatPrice(product.price)}</p>
            
            <div className="mt-4 flex flex-wrap gap-2">
                <span className="inline-block bg-gray-200 dark:bg-gray-700 rounded-full px-3 py-1 text-sm font-semibold text-gray-700 dark:text-gray-200">
                    Condition: {product.condition}
                </span>
                 <span className={`inline-block rounded-full px-3 py-1 text-sm font-semibold ${product.status === 'Available' ? 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300' : 'bg-gray-100 text-gray-800 dark:bg-gray-600 dark:text-gray-200'}`}>
                    {product.status}
                </span>
            </div>

            <div className="mt-6 prose dark:prose-invert text-secondary-light dark:text-secondary-dark">
              <p>{product.description}</p>
            </div>
            
            <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700 space-y-2">
                 <p className="flex items-center text-sm text-secondary-light dark:text-secondary-dark mt-1">
                    <MapPin size={14} className="mr-1.5" /> Delivery from: <span className="font-semibold text-primary-light dark:text-primary-dark ml-1">{product.state}</span>
                </p>
                 <p className="text-sm text-secondary-light dark:text-secondary-dark">
                    Sold by: {product.seller.businessId ? (
                        <Link to={`/declutter-partners/${product.seller.businessId}`} className="font-semibold text-primary-light dark:text-primary-dark hover:underline">{product.seller.businessName}</Link>
                    ) : (
                        <span className="font-semibold text-primary-light dark:text-primary-dark">{product.seller.name}</span>
                    )}
                </p>
                <p className="text-sm text-secondary-light dark:text-secondary-dark">
                    Delivery/Exchange: <span className="font-semibold text-primary-light dark:text-primary-dark">To be discussed between buyer and seller.</span>
                </p>
            </div>

            <div className="mt-8 flex flex-col gap-4">
               <div className="flex flex-col sm:flex-row gap-4">
                  <button 
                      onClick={handleMessageSeller}
                      disabled={!user || isOwnProduct}
                      className="w-full sm:flex-1 bg-primary-light dark:bg-primary-dark text-background-light dark:text-background-dark font-bold py-3 px-8 rounded-md text-lg hover:bg-opacity-90 transition-colors flex items-center justify-center disabled:bg-gray-400 disabled:cursor-not-allowed"
                  >
                      <MessageSquare className="mr-2" />
                      {isOwnProduct ? "This is your listing" : "Contact Seller"}
                  </button>
                  {!isOwnProduct && user && product.status === 'Available' && (
                      <Link 
                          to={`/checkout/${product.id}`}
                          className="w-full sm:flex-1 bg-accent text-primary-light font-bold py-3 px-8 rounded-md text-lg hover:bg-accent-hover transition-colors flex items-center justify-center"
                      >
                          Buy Now
                      </Link>
                  )}
              </div>
              
              <div className="mt-2 p-3 rounded-md bg-yellow-50 dark:bg-yellow-900/50 border border-yellow-200 dark:border-yellow-700 flex items-start gap-2">
                  <Shield className="h-5 w-5 text-yellow-600 dark:text-yellow-300 mt-0.5 flex-shrink-0" />
                  <p className="text-xs text-yellow-800 dark:text-yellow-200">
                      <strong>Buyer Safety Reminder:</strong> Always meet in public places and confirm the product's condition before payment.
                  </p>
              </div>

              {!user && (
                <div className="text-center p-3 rounded-md bg-yellow-100 dark:bg-yellow-900/50 border border-yellow-300 dark:border-yellow-700">
                  <p className="text-sm text-yellow-800 dark:text-yellow-200">
                    <LogIn className="inline h-4 w-4 mr-1"/>
                    Please <Link to="/login" state={{ from: location }} className="font-bold underline">sign in</Link> to buy or message the seller.
                  </p>
                </div>
              )}

              <div className="flex items-center justify-start gap-4 mt-2">
                <div className="button-container px-2">
                  <button onClick={handleToggleWishlist} disabled={!user || isOwnProduct} className="action-button" title={isInWishlist ? 'In Wishlist' : 'Add to Wishlist'}>
                      <Heart className={`icon h-5 w-5 ${isInWishlist ? 'fill-current text-accent' : 'text-secondary-light dark:text-secondary-dark'}`} />
                  </button>
                  <button onClick={() => setReportModalOpen(true)} disabled={!user || isOwnProduct} className="action-button" title="Report Item">
                      <Flag className="icon h-5 w-5 text-secondary-light dark:text-secondary-dark" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {relatedProducts.length > 0 && (
        <section className="py-16 sm:py-24 bg-white dark:bg-gray-900">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-center mb-8 text-primary-light dark:text-primary-dark">You might also like...</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
    </>
  );
};

export default ProductPage;