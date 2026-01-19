import React, { useState, useContext, useEffect } from 'react';
import { PlusCircle, List, ShoppingBag, User as UserIcon, Edit3, Save, Trash2, X, Eye, DollarSign, Building, AlertTriangle, CheckCircle, Tag, ShieldAlert, MessageSquare, Bookmark, Image as ImageIcon } from 'lucide-react';
import { AuthContext } from '../contexts/AuthContext';
import { NotificationContext } from '../contexts/NotificationContext';
import { User, Product, Order, OrderStatus, Transaction, Business } from '../types';
import { CATEGORIES, NIGERIAN_STATES, COMMISSION_RATE, ORDERS, BANNED_KEYWORDS } from '../constants';
import * as storage from '../services/storageService';
import AgreementModal from '../components/AgreementModal';
import RegisteredAgents from '../components/RegisteredAgents';
import SavedSearches from '../components/SavedSearches';

const DashboardPage: React.FC = () => {
  const { user, addStrike } = useContext(AuthContext);
  const { addNotification } = useContext(NotificationContext);
  const [activeTab, setActiveTab] = useState('listings');
  
  const [isAgreementModalOpen, setAgreementModalOpen] = useState(false);
  const [hasAgreed, setHasAgreed] = useState(false);
  const [isPreviewing, setIsPreviewing] = useState(false);
  const [itemToPreview, setItemToPreview] = useState<any>(null);

  const [userItems, setUserItems] = useState<Product[]>([]);
  const [userOrders, setUserOrders] = useState<Order[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [userBusiness, setUserBusiness] = useState<Business | null>(null);
  const [view, setView] = useState<'available' | 'sold'>('available');

  const isDeactivated = user?.status === 'Deactivated';

  // Form state for new item
  const [newItemForm, setNewItemForm] = useState({
      name: '',
      description: '',
      price: '',
      condition: 'Fairly Used',
      category: CATEGORIES[0].slug,
      state: user?.state || NIGERIAN_STATES[0],
      images: [] as string[],
  });

  useEffect(() => {
    if (user) {
      setHasAgreed(storage.hasUserAgreed(user.id));
      setUserItems(storage.getProducts().filter(p => p.seller.id === user.id));
      setUserOrders(ORDERS.filter(o => o.buyerId === user.id)); // Assuming ORDERS is still mock for purchases
      setTransactions(storage.getTransactions(user.id));
      const business = storage.getBusinessByOwnerId(user.id);
      setUserBusiness(business || null);
    }
  }, [user, activeTab]);
  
  // Effect for checking saved search notifications
  useEffect(() => {
    if (user) {
        const checkSavedSearches = () => {
            const savedSearches = storage.getSavedSearches(user.id);
            const allProducts = storage.getProducts();

            savedSearches.forEach(search => {
                const newItems = allProducts.filter(product => {
                    const productDate = new Date(product.createdAt);
                    const lastCheckedDate = new Date(search.lastChecked);
                    
                    if (productDate <= lastCheckedDate) return false;

                    const p = search.params;
                    const matchesQuery = p.q ? product.name.toLowerCase().includes(p.q.toLowerCase()) || product.description.toLowerCase().includes(p.q.toLowerCase()) : true;
                    const matchesState = p.state ? product.state === p.state : true;
                    const matchesCategory = p.category ? product.category === p.category : true;
                    const matchesCondition = p.condition ? product.condition === p.condition : true;
                    const matchesMinPrice = p.minPrice ? product.price >= Number(p.minPrice) : true;
                    const matchesMaxPrice = p.maxPrice ? product.price <= Number(p.maxPrice) : true;

                    return matchesQuery && matchesState && matchesCategory && matchesCondition && matchesMinPrice && matchesMaxPrice;
                });

                if (newItems.length > 0) {
                    addNotification({
                        message: `Found ${newItems.length} new item(s) for your saved search: "${search.name}"`,
                        type: 'info'
                    });
                }
                storage.updateSavedSearchLastChecked(user.id, search.id);
            });
        };
        checkSavedSearches();
    }
  }, [user, addNotification]);

  const refreshUserItems = () => {
      if(user) setUserItems(storage.getProducts().filter(p => p.seller.id === user.id));
  }
  
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
        const files = Array.from(e.target.files).slice(0, 4); // Limit to 4 images
        const imagePromises = files.map((file: File) => {
            return new Promise<string>((resolve, reject) => {
                const reader = new FileReader();
                reader.onloadend = () => resolve(reader.result as string);
                reader.onerror = reject;
                reader.readAsDataURL(file);
            });
        });
        Promise.all(imagePromises).then(base64Images => {
            setNewItemForm(prev => ({ ...prev, images: base64Images }));
        });
    }
  };

  const handleListSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if(isDeactivated) {
        addNotification({ message: 'Your account is deactivated. You cannot list new items.', type: 'error' });
        return;
    }
    if (!hasAgreed) {
        setAgreementModalOpen(true);
        return;
    }
    setItemToPreview(newItemForm);
    setIsPreviewing(true);
  };
  
  const confirmPublish = () => {
    if(user && itemToPreview) {
        const sellerInfo = {
            id: user.id,
            name: user.name,
            ...(userBusiness && {
                businessId: userBusiness.id,
                businessName: userBusiness.name,
            }),
        };

        const result = storage.addProduct({
            name: itemToPreview.name,
            description: itemToPreview.description,
            price: Number(itemToPreview.price),
            condition: itemToPreview.condition,
            category: itemToPreview.category,
            state: itemToPreview.state,
            images: itemToPreview.images.length > 0 ? itemToPreview.images : ['https://images.unsplash.com/photo-1588964893742-d636423ca8d2?q=80&w=1587&auto=format&fit=crop'], // Placeholder
            seller: sellerInfo,
        });

        if (result.success) {
            addNotification({ message: 'Item listed successfully!', type: 'success' });
            refreshUserItems();
            setIsPreviewing(false);
            setItemToPreview(null);
            // Reset form
            setNewItemForm({
                name: '', description: '', price: '', condition: 'Fairly Used',
                category: CATEGORIES[0].slug, state: user?.state || NIGERIAN_STATES[0], images: []
            });
        } else {
            addNotification({ message: result.message, type: 'error' });
            addStrike();
            setIsPreviewing(false);
        }
    }
  }

  const handleAgreement = () => {
      if(user) {
        storage.setUserAgreement(user.id);
        setHasAgreed(true);
        setAgreementModalOpen(false);
        // Automatically open preview after agreement
        setItemToPreview(newItemForm);
        setIsPreviewing(true);
      }
  };
  
  const handleItemUpdate = (updatedItem: Product) => {
    storage.updateProduct(updatedItem);
    refreshUserItems();
    addNotification({ message: 'Item updated successfully!', type: 'success'});
  };
  
  const handleItemDelete = (itemId: string) => {
    storage.deleteProduct(itemId);
    refreshUserItems();
    addNotification({ message: 'Item deleted successfully!', type: 'success'});
  };

  const handleMarkAsSold = (item: Product) => {
    storage.updateProduct({ ...item, status: 'Sold' });
    storage.addTransaction(item);
    addNotification({ message: `${item.name} marked as sold!`, type: 'success' });
    refreshUserItems();
    if(user) setTransactions(storage.getTransactions(user.id));
  };

  const handleConfirmReceipt = (orderId: string) => {
      setUserOrders(prev => prev.map(o => o.id === orderId ? {...o, status: 'Completed'} : o));
      const order = ORDERS.find(o => o.id === orderId);
      if(order) {
        order.status = 'Completed'; // Mutating mock data for simulation
        
        // Add transaction for the seller
        const product = storage.getProductById(order.productId);
        if (product) {
            storage.addTransaction(product);
             addNotification({ message: 'Receipt confirmed! The seller has been notified.', type: 'success' });
        }
      } else {
        addNotification({ message: 'Could not find order to confirm.', type: 'error' });
      }
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'purchases':
        return <MyPurchases orders={userOrders} onConfirmReceipt={handleConfirmReceipt} />;
      case 'earnings':
        return <Earnings transactions={transactions} />;
      case 'saved-searches':
        return <SavedSearches />;
      case 'settings':
        return <ProfileSettings />;
      case 'discussions':
        return <MyDiscussions />;
      case 'listings':
      default:
        return <MyListings items={userItems} onUpdate={handleItemUpdate} onDelete={handleItemDelete} onMarkAsSold={handleMarkAsSold} view={view} setView={setView} />;
    }
  };

  return (
    <>
      <AgreementModal isOpen={isAgreementModalOpen} onClose={() => setAgreementModalOpen(false)} onAgree={handleAgreement} />
      {isPreviewing && <PreviewModal item={itemToPreview} onConfirm={confirmPublish} onClose={() => setIsPreviewing(false)} />}
      <div className="bg-background-light dark:bg-background-dark min-h-screen">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 max-w-7xl">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10">
            <div>
                <h1 className="text-4xl font-serif font-bold text-primary-light dark:text-primary-dark">My Dashboard</h1>
                <p className="mt-2 text-lg text-secondary-light dark:text-secondary-dark">Welcome back, {user?.name.split(' ')[0]}! 👋</p>
            </div>
            <StrikeWarning strikes={user?.strikes || 0} />
          </div>

          <div className="flex flex-col lg:flex-row gap-10">
            <div className={`relative w-full lg:w-2/5 bg-white dark:bg-gray-900 p-8 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 self-start`}>
              <h2 className="text-2xl font-semibold mb-6 text-primary-light dark:text-primary-dark flex items-center">
                <PlusCircle className="mr-3 h-6 w-6 text-accent" />
                List a New Item
              </h2>
              {userBusiness && (
                <div className="mb-4 p-3 bg-blue-50 dark:bg-blue-900/50 rounded-md text-sm text-blue-800 dark:text-blue-200 border border-blue-200 dark:border-blue-700">
                    You are listing as a Declutter Partner: <strong>{userBusiness.name}</strong>.
                </div>
              )}
              {isDeactivated && (
                  <div className="absolute inset-0 bg-gray-500/30 dark:bg-gray-900/50 flex items-center justify-center rounded-lg z-10">
                      <div className="text-center p-4 bg-white/80 dark:bg-gray-800/80 rounded-lg shadow-xl">
                          <p className="font-bold text-red-600">Account Deactivated</p>
                          <p className="text-sm text-secondary-light dark:text-secondary-dark">You cannot list new items due to policy violations.</p>
                      </div>
                  </div>
              )}
              <form onSubmit={handleListSubmit} className={`space-y-6 ${isDeactivated ? 'opacity-50' : ''}`}>
                <div>
                  <label htmlFor="itemName" className="block text-sm font-medium text-secondary-light dark:text-secondary-dark">Item Name</label>
                  <input type="text" id="itemName" name="name" required value={newItemForm.name} onChange={e => setNewItemForm({...newItemForm, name: e.target.value})} className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-accent focus:border-accent" disabled={isDeactivated} />
                </div>
                <div>
                  <label htmlFor="description" className="block text-sm font-medium text-secondary-light dark:text-secondary-dark">Description</label>
                  <textarea id="description" name="description" rows={3} required value={newItemForm.description} onChange={e => setNewItemForm({...newItemForm, description: e.target.value})} className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-accent focus:border-accent" disabled={isDeactivated}></textarea>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   <div>
                      <label htmlFor="price" className="block text-sm font-medium text-secondary-light dark:text-secondary-dark">Price (NGN)</label>
                      <input type="number" id="price" name="price" required value={newItemForm.price} onChange={e => setNewItemForm({...newItemForm, price: e.target.value})} className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-accent focus:border-accent" disabled={isDeactivated} />
                  </div>
                   <div>
                       <label htmlFor="condition" className="block text-sm font-medium text-secondary-light dark:text-secondary-dark">Condition</label>
                      <select id="condition" name="condition" required value={newItemForm.condition} onChange={e => setNewItemForm({...newItemForm, condition: e.target.value as any})} className="mt-1 block w-full pl-3 pr-10 py-2 text-base bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-accent focus:border-accent rounded-md" disabled={isDeactivated}>
                          <option>New</option>
                          <option>Fairly Used</option>
                      </select>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label htmlFor="category" className="block text-sm font-medium text-secondary-light dark:text-secondary-dark">Category</label>
                        <select id="category" name="category" required value={newItemForm.category} onChange={e => setNewItemForm({...newItemForm, category: e.target.value})} className="mt-1 block w-full pl-3 pr-10 py-2 text-base bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-accent focus:border-accent rounded-md" disabled={isDeactivated}>
                            {CATEGORIES.map(cat => <option key={cat.slug} value={cat.slug}>{cat.name}</option>)}
                        </select>
                    </div>
                    <div>
                        <label htmlFor="state" className="block text-sm font-medium text-secondary-light dark:text-secondary-dark">State</label>
                        <select id="state" name="state" required value={newItemForm.state} onChange={e => setNewItemForm({...newItemForm, state: e.target.value})} className="mt-1 block w-full pl-3 pr-10 py-2 text-base bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-accent focus:border-accent rounded-md" disabled={isDeactivated}>
                            {NIGERIAN_STATES.map(state => <option key={state}>{state}</option>)}
                        </select>
                    </div>
                </div>
                 <div>
                    <label className="block text-sm font-medium text-secondary-light dark:text-secondary-dark">Images (up to 4)</label>
                    <div className="mt-1">
                        <input id="file-upload" name="file-upload" type="file" className="sr-only" multiple accept="image/*" onChange={handleImageChange} disabled={isDeactivated} />
                         <label htmlFor="file-upload" className={`cursor-pointer flex justify-center px-6 pt-5 pb-6 border-2 border-dashed rounded-md ${isDeactivated ? 'cursor-not-allowed bg-gray-100 dark:bg-gray-800' : 'border-gray-300 dark:border-gray-600'}`}>
                            <div className="space-y-1 text-center">
                                <ImageIcon className="mx-auto h-12 w-12 text-gray-400" />
                                <p className="text-sm text-gray-600 dark:text-gray-400">Click to upload or drag and drop</p>
                            </div>
                        </label>
                    </div>
                    {newItemForm.images.length > 0 && (
                        <div className="mt-2 grid grid-cols-4 gap-2">
                            {newItemForm.images.map((src, i) => <img key={i} src={src} alt={`preview ${i}`} className="h-20 w-20 object-cover rounded shadow-sm border border-gray-200 dark:border-gray-700"/>)}
                        </div>
                    )}
                </div>
                <div>
                  <button type="submit" className="w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-md shadow-sm text-lg font-medium text-primary-light bg-accent hover:bg-accent-hover focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-500 disabled:bg-gray-400 disabled:cursor-not-allowed" disabled={isDeactivated}>
                    <Eye className="mr-2 h-5 w-5" /> Preview & List Item
                  </button>
                  <p className="text-xs text-center mt-2 text-gray-500">A {COMMISSION_RATE * 100}% commission applies to each successful sale.</p>
                </div>
              </form>
            </div>
            
            <div className="w-full lg:w-3/5">
                <div className="border-b border-gray-200 dark:border-gray-700">
                  <nav className="-mb-px flex space-x-6 overflow-x-auto" aria-label="Tabs">
                    <TabButton name="listings" label="My Listings" icon={List} activeTab={activeTab} setActiveTab={setActiveTab} />
                    <TabButton name="purchases" label="My Purchases" icon={ShoppingBag} activeTab={activeTab} setActiveTab={setActiveTab} />
                    <TabButton name="earnings" label="Earnings" icon={DollarSign} activeTab={activeTab} setActiveTab={setActiveTab} />
                    <TabButton name="saved-searches" label="Saved Searches" icon={Bookmark} activeTab={activeTab} setActiveTab={setActiveTab} />
                    <TabButton name="settings" label="Settings" icon={UserIcon} activeTab={activeTab} setActiveTab={setActiveTab} />
                  </nav>
                </div>
                <div className="mt-8">
                    {renderContent()}
                </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

const TabButton = ({ name, label, icon: Icon, activeTab, setActiveTab }) => (
    <button onClick={() => setActiveTab(name)} className={`${activeTab === name ? 'border-accent text-accent' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-200'} whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm flex items-center`}>
        <Icon className="mr-2 h-5 w-5"/> {label}
    </button>
);

const OrderStatusBadge = ({ status }: { status: OrderStatus }) => {
    const statusStyles: Record<OrderStatus, string> = {
        'Pending Payment': 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200',
        'In Escrow': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300',
        'Awaiting Confirmation': 'bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300',
        'Completed': 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300',
        'Disputed': 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300',
        'Failed': 'bg-red-200 text-red-900 dark:bg-red-900/60 dark:text-red-200',
    };
    return <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${statusStyles[status]}`}>{status}</span>
};

const StrikeWarning = ({ strikes }: { strikes: number }) => {
    const strikeColor = strikes >= 4 ? 'text-red-600 dark:text-red-400 border-red-500 bg-red-50 dark:bg-red-900/50' 
                      : strikes >= 2 ? 'text-yellow-600 dark:text-yellow-400 border-yellow-500 bg-yellow-50 dark:bg-yellow-900/50'
                      : 'text-secondary-light dark:text-secondary-dark border-gray-300 dark:border-gray-600';
    return (
        <div className={`mt-4 md:mt-0 p-3 rounded-lg border flex items-center gap-3 ${strikeColor}`}>
            <ShieldAlert className="h-6 w-6"/>
            <div>
                <p className="font-bold">Strike Warnings</p>
                <p className="text-sm">You have {strikes} out of 5 strikes.</p>
            </div>
        </div>
    );
};

const MyPurchases = ({ orders, onConfirmReceipt }) => (
    <div className="space-y-4">
        {orders.length > 0 ? (
            orders.map(order => (
                <div key={order.id} className="p-4 bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                        <img src={order.productImage} alt={order.productName} className="w-24 h-24 object-cover rounded-md"/>
                        <div className="flex-grow">
                            <p className="font-semibold text-primary-light dark:text-primary-dark">{order.productName}</p>
                            <p className="text-sm text-secondary-light dark:text-secondary-dark">Sold by {order.sellerName}</p>
                            <p className="text-sm font-bold text-primary-light dark:text-primary-dark">NGN {order.amount.toLocaleString()}</p>
                             <p className="text-xs text-gray-500 mt-1">On: {order.date}</p>
                        </div>
                        <div className="text-right flex-shrink-0">
                            <OrderStatusBadge status={order.status} />
                        </div>
                    </div>
                    {order.status === 'Awaiting Confirmation' && (
                        <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700 flex flex-col sm:flex-row items-center justify-between gap-2">
                            <p className="text-sm text-secondary-light dark:text-secondary-dark">Have you received and verified your item?</p>
                            <div className="flex gap-2">
                                <button className="text-sm py-1 px-3 rounded-md border border-red-500 text-red-500 hover:bg-red-50">Report Issue</button>
                                <button onClick={() => onConfirmReceipt(order.id)} className="text-sm py-1 px-3 rounded-md bg-green-600 text-white hover:bg-green-700">Confirm Receipt</button>
                            </div>
                        </div>
                    )}
                </div>
            ))
        ) : (
            <p className="text-center text-gray-500 dark:text-gray-400 py-8">You have not purchased any items yet.</p>
        )}
    </div>
);

const MyDiscussions = () => (
    <div className="text-center py-16 border-2 border-dashed rounded-lg">
        <MessageSquare className="mx-auto h-12 w-12 text-gray-400" />
        <h3 className="mt-2 text-xl font-medium text-primary-light dark:text-primary-dark">No Discussions Yet</h3>
        <p className="mt-1 text-sm text-secondary-light dark:text-secondary-dark">Your conversations about delivery arrangements will appear here.</p>
    </div>
);

const Earnings = ({ transactions }: { transactions: Transaction[] }) => {
    const totalRevenue = transactions.reduce((acc, t) => acc + t.amount, 0);
    const totalCommission = transactions.reduce((acc, t) => acc + t.commission, 0);
    const netEarnings = totalRevenue - totalCommission;
    const formatPrice = (price) => new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN' }).format(price);
    
    return (
        <div className="space-y-6">
            <div className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
                <h3 className="text-xl font-semibold text-primary-light dark:text-primary-dark mb-6">Earnings Summary</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                    <div className="p-4 bg-gray-100 dark:bg-gray-700 rounded-lg">
                        <p className="text-sm text-secondary-light dark:text-secondary-dark">Total Revenue</p>
                        <p className="text-2xl font-bold text-primary-light dark:text-primary-dark">{formatPrice(totalRevenue)}</p>
                    </div>
                     <div className="p-4 bg-gray-100 dark:bg-gray-700 rounded-lg">
                        <p className="text-sm text-secondary-light dark:text-secondary-dark">DeclutterHub Fees</p>
                        <p className="text-2xl font-bold text-red-500">-{formatPrice(totalCommission)}</p>
                    </div>
                     <div className="p-4 bg-green-100 dark:bg-green-900/50 rounded-lg">
                        <p className="text-sm text-green-800 dark:text-green-300">Net Earnings</p>
                        <p className="text-2xl font-bold text-green-600 dark:text-green-400">{formatPrice(netEarnings)}</p>
                    </div>
                </div>
                <p className="text-center text-xs text-gray-500 mt-6">Earnings are based on completed and confirmed sales. Payouts are processed monthly.</p>
            </div>
            <div>
                <h3 className="text-xl font-semibold text-primary-light dark:text-primary-dark mb-4">Transaction History</h3>
                <div className="space-y-4">
                    {transactions.length > 0 ? (
                         transactions.map(t => (
                            <div key={t.id} className="flex items-center p-4 bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
                                <CheckCircle className="h-8 w-8 text-green-500 mr-4"/>
                                <div className="flex-grow">
                                    <p className="font-semibold">{t.productName}</p>
                                    <p className="text-xs text-gray-500">{new Date(t.date).toLocaleString()}</p>
                                </div>
                                <div className="text-right">
                                    <p className="font-bold text-green-600">+{formatPrice(t.netEarning)}</p>
                                    <p className="text-xs text-gray-500">Sale: {formatPrice(t.amount)}</p>
                                </div>
                            </div>
                         ))
                    ) : <p className="text-center text-gray-500 py-4">No transactions yet.</p>}
                </div>
            </div>
        </div>
    )
};

const MyListings = ({ items, onUpdate, onDelete, onMarkAsSold, view, setView }) => {
    const [editingItem, setEditingItem] = useState<Product | null>(null);
    const [deletingItem, setDeletingItem] = useState<Product | null>(null);
    const filteredItems = items.filter(item => view === 'sold' ? item.status === 'Sold' : item.status === 'Available');

    return (
        <>
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2 rounded-lg p-1 bg-gray-200 dark:bg-gray-900">
                    <button onClick={() => setView('available')} className={`px-4 py-1.5 text-sm font-semibold rounded-md transition-colors ${view === 'available' ? 'bg-white dark:bg-gray-700 shadow' : 'text-secondary-light dark:text-secondary-dark'}`}>Available</button>
                    <button onClick={() => setView('sold')} className={`px-4 py-1.5 text-sm font-semibold rounded-md transition-colors ${view === 'sold' ? 'bg-white dark:bg-gray-700 shadow' : 'text-secondary-light dark:text-secondary-dark'}`}>Sold</button>
                </div>
            </div>
            <div className="space-y-4">
                {filteredItems.length > 0 ? (
                    filteredItems.map(item => (
                        <div key={item.id} className="p-4 bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
                           <div className="flex items-start gap-4">
                                <img src={item.images[0]} alt={item.name} className="w-20 h-20 object-cover rounded-md"/>
                                <div className="flex-grow">
                                    <p className="font-semibold text-primary-light dark:text-primary-dark">{item.name}</p>
                                    <p className="text-sm text-secondary-light dark:text-secondary-dark">NGN {item.price.toLocaleString()}</p>
                                     <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${item.status === 'Available' ? 'bg-green-100 text-green-800' : 'bg-gray-200 text-gray-800'}`}>{item.status}</span>
                                </div>
                                {item.status === 'Available' && (
                                    <div className="flex flex-col items-end space-y-2 flex-shrink-0">
                                        <button onClick={() => setEditingItem(item)} className="text-sm text-accent hover:underline flex items-center"><Edit3 size={14} className="mr-1" />Edit</button>
                                        <button onClick={() => setDeletingItem(item)} className="text-sm text-red-500 hover:underline flex items-center"><Trash2 size={14} className="mr-1" />Delete</button>
                                    </div>
                                )}
                            </div>
                            {item.status === 'Available' && (
                                <div className="mt-3 pt-3 border-t border-gray-200 dark:border-gray-700">
                                    <button onClick={() => onMarkAsSold(item)} className="w-full text-sm py-2 px-3 rounded-md bg-accent/20 text-accent font-semibold hover:bg-accent/30 transition-colors flex items-center justify-center">
                                        <Tag size={16} className="mr-2"/> Mark as Sold
                                    </button>
                                </div>
                            )}
                        </div>
                    ))
                ) : (
                    <p className="text-center text-gray-500 dark:text-gray-400 py-8">You have no {view} listings.</p>
                )}
            </div>
            {editingItem && <EditItemModal item={editingItem} onUpdate={onUpdate} onClose={() => setEditingItem(null)} />}
            {deletingItem && <DeleteConfirmationModal item={deletingItem} onDelete={onDelete} onClose={() => setDeletingItem(null)} />}
        </>
    );
};

const EditItemModal = ({ item, onUpdate, onClose }) => {
    const [formData, setFormData] = useState(item);
    
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: name === 'price' ? Number(value) : value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onUpdate(formData);
        onClose();
    };

    return (
        <div className="fixed inset-0 z-[60] bg-black bg-opacity-50 flex items-center justify-center p-4" onClick={onClose}>
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl w-full max-w-lg p-6 relative" onClick={e => e.stopPropagation()}>
                <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"><X size={24} /></button>
                <h2 className="text-2xl font-bold font-serif mb-4">Edit Item</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium">Item Name</label>
                        <input type="text" name="name" value={formData.name} onChange={handleChange} className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md" />
                    </div>
                    <div>
                        <label htmlFor="price" className="block text-sm font-medium">Price (NGN)</label>
                        <input type="number" name="price" value={formData.price} onChange={handleChange} className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md" />
                    </div>
                    <div>
                        <label htmlFor="description" className="block text-sm font-medium">Description</label>
                        <textarea name="description" value={formData.description} onChange={handleChange} rows={4} className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md"></textarea>
                    </div>
                    <div className="flex justify-end gap-3 pt-4">
                        <button type="button" onClick={onClose} className="py-2 px-4 border rounded-md">Cancel</button>
                        <button type="submit" className="py-2 px-4 bg-accent text-primary-light rounded-md">Save Changes</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

const DeleteConfirmationModal = ({ item, onDelete, onClose }) => {
    return (
        <div className="fixed inset-0 z-[60] bg-black bg-opacity-50 flex items-center justify-center p-4" onClick={onClose}>
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl w-full max-w-sm p-6 text-center" onClick={e => e.stopPropagation()}>
                <h2 className="text-xl font-bold mb-2">Are you sure?</h2>
                <p className="text-secondary-light dark:text-secondary-dark mb-6">Do you really want to delete "{item.name}"? This action cannot be undone.</p>
                <div className="flex justify-center gap-4">
                    <button onClick={onClose} className="py-2 px-6 border rounded-md">Cancel</button>
                    <button onClick={() => { onDelete(item.id); onClose(); }} className="py-2 px-6 bg-red-600 text-white rounded-md">Delete</button>
                </div>
            </div>
        </div>
    );
};

// NEW: Listing Preview Modal Component
const PreviewModal = ({ item, onConfirm, onClose }) => {
    const formatPrice = (price) => new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN' }).format(price);
    const [activeImage, setActiveImage] = useState(item.images[0] || 'https://images.unsplash.com/photo-1588964893742-d636423ca8d2?q=80&w=1587&auto=format&fit=crop');

    return (
        <div className="fixed inset-0 z-[80] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto" onClick={onClose}>
            <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl w-full max-w-4xl relative flex flex-col md:flex-row overflow-hidden animate-in fade-in zoom-in duration-300" onClick={e => e.stopPropagation()}>
                <button onClick={onClose} className="absolute top-4 right-4 z-20 p-1.5 bg-black/20 hover:bg-black/40 rounded-full text-white transition-colors">
                    <X size={24} />
                </button>
                
                {/* Left Side: Images */}
                <div className="w-full md:w-1/2 bg-gray-100 dark:bg-black p-6 flex flex-col">
                    <div className="flex-grow flex items-center justify-center mb-4">
                        <img src={activeImage} alt="Active preview" className="max-h-[400px] w-full object-contain rounded-lg shadow-inner" />
                    </div>
                    {item.images.length > 0 && (
                        <div className="flex gap-3 justify-center">
                            {item.images.map((img, i) => (
                                <button key={i} onClick={() => setActiveImage(img)} className={`w-16 h-16 rounded-md overflow-hidden border-2 transition-all ${activeImage === img ? 'border-accent scale-110 shadow-lg' : 'border-transparent opacity-60'}`}>
                                    <img src={img} alt={`Preview ${i}`} className="w-full h-full object-cover" />
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                {/* Right Side: Details */}
                <div className="w-full md:w-1/2 p-8 flex flex-col">
                    <div className="flex-grow">
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-xs font-bold uppercase tracking-widest text-accent">{item.category.replace('-', ' ')}</span>
                            <span className="px-2 py-0.5 bg-gray-100 dark:bg-gray-800 rounded text-[10px] font-bold text-secondary-light dark:text-secondary-dark">{item.condition}</span>
                        </div>
                        <h3 className="text-3xl font-serif font-bold text-primary-light dark:text-primary-dark leading-tight">{item.name}</h3>
                        <p className="text-2xl font-bold text-primary-light dark:text-primary-dark mt-4">{formatPrice(item.price)}</p>
                        
                        <div className="mt-6 flex items-center text-sm text-secondary-light dark:text-secondary-dark">
                            <Building size={16} className="mr-2 text-accent" />
                            Listing from: <span className="font-semibold text-primary-light dark:text-primary-dark ml-1">{item.state}</span>
                        </div>

                        <div className="mt-8 border-t border-gray-100 dark:border-gray-800 pt-6">
                            <h4 className="text-xs font-bold uppercase text-secondary-light dark:text-secondary-dark mb-2 tracking-widest">Item Description</h4>
                            <div className="text-sm text-primary-light dark:text-primary-dark leading-relaxed h-[150px] overflow-y-auto pr-2 custom-scrollbar">
                                {item.description}
                            </div>
                        </div>
                    </div>

                    <div className="mt-8 grid grid-cols-2 gap-4">
                        <button onClick={onClose} className="w-full py-3 px-6 rounded-xl border border-gray-200 dark:border-gray-700 text-sm font-bold text-secondary-light dark:text-secondary-dark hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                            Edit Details
                        </button>
                        <button onClick={onConfirm} className="w-full py-3 px-6 rounded-xl bg-accent text-primary-light text-sm font-bold hover:bg-accent-hover transform active:scale-95 transition-all flex items-center justify-center">
                            <CheckCircle size={18} className="mr-2" /> Publish Now
                        </button>
                    </div>
                </div>
            </div>
            <style>{`
                .custom-scrollbar::-webkit-scrollbar { width: 4px; }
                .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
                .custom-scrollbar::-webkit-scrollbar-thumb { background: #d1d5db; border-radius: 10px; }
                .dark .custom-scrollbar::-webkit-scrollbar-thumb { background: #4b5563; }
            `}</style>
        </div>
    );
};

const ProfileSettings = () => {
    const { user, updateUser } = useContext(AuthContext);
    const { addNotification } = useContext(NotificationContext);
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({ name: user?.name || '', email: user?.email || '', state: user?.state || '' });
    const [profilePicPreview, setProfilePicPreview] = useState<string | null>(user?.profilePictureUrl || null);

    useEffect(() => {
        if (user) {
            setFormData({ name: user.name, email: user.email, state: user.state || '' });
            setProfilePicPreview(user.profilePictureUrl || null);
        }
    }, [user]);

    const handlePictureChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            const reader = new FileReader();
            reader.onloadend = () => setProfilePicPreview(reader.result as string);
            reader.readAsDataURL(file);
        }
    };

    const handleSave = () => {
        const updatedData: Partial<User> = { ...formData };
        if (profilePicPreview !== user?.profilePictureUrl) {
            updatedData.profilePictureUrl = profilePicPreview || '';
        }
        updateUser(updatedData);
        addNotification({ message: 'Profile updated successfully!', type: 'success' });
        setIsEditing(false);
    };

    return (
        <div className="p-8 bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-semibold text-primary-light dark:text-primary-dark">Profile Information</h3>
                {!isEditing && (
                    <button onClick={() => setIsEditing(true)} className="flex items-center text-sm font-medium text-accent hover:underline">
                        <Edit3 className="mr-1 h-4 w-4" /> Edit Profile
                    </button>
                )}
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-6">
                <div className="relative">
                    <img src={profilePicPreview || `https://i.pravatar.cc/150?u=${user?.id}`} alt="Profile" className="w-32 h-32 rounded-full object-cover" />
                    {isEditing && (
                        <label htmlFor="profile-pic-upload" className="absolute bottom-0 right-0 bg-accent text-white rounded-full p-2 cursor-pointer hover:bg-accent-hover">
                            <Edit3 size={16} />
                            <input id="profile-pic-upload" type="file" className="hidden" accept="image/*" onChange={handlePictureChange} />
                        </label>
                    )}
                </div>
                <div className="flex-grow w-full space-y-4">
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium text-secondary-light dark:text-secondary-dark">Full Name</label>
                        <input type="text" id="name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} disabled={!isEditing} className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm disabled:bg-gray-100 dark:disabled:bg-gray-600" />
                    </div>
                     <div>
                        <label htmlFor="email" className="block text-sm font-medium text-secondary-light dark:text-secondary-dark">Email Address</label>
                        <input type="email" id="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} disabled={!isEditing} className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm disabled:bg-gray-100 dark:disabled:bg-gray-600" />
                    </div>
                     <div>
                        <label htmlFor="state" className="block text-sm font-medium text-secondary-light dark:text-secondary-dark">State</label>
                        <select id="state" value={formData.state} onChange={(e) => setFormData({...formData, state: e.target.value})} disabled={!isEditing} className="mt-1 block w-full pl-3 pr-10 py-2 text-base bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-accent focus:border-accent rounded-md disabled:bg-gray-100 dark:disabled:bg-gray-600">
                             {NIGERIAN_STATES.map(state => <option key={state} value={state}>{state}</option>)}
                        </select>
                    </div>
                </div>
            </div>
            
            {isEditing && (
                <div className="pt-6 flex justify-end gap-3">
                    <button onClick={() => setIsEditing(false)} className="inline-flex justify-center py-2 px-4 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-primary-light dark:text-primary-dark bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
                        Cancel
                    </button>
                    <button onClick={handleSave} className="inline-flex justify-center items-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-primary-light bg-accent hover:bg-accent-hover">
                        <Save className="mr-2 h-4 w-4" /> Save Changes
                    </button>
                </div>
            )}
        </div>
    );
};

export default DashboardPage;