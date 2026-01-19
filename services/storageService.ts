

import { Product, Business, Transaction, User, ItemReport, SavedSearch } from '../types';
import { INITIAL_PRODUCTS, INITIAL_BUSINESSES, COMMISSION_RATE, BANNED_KEYWORDS, DEFAULT_PROFILE_PICS } from '../constants';

// --- Helper Functions ---
const getFromStorage = <T>(key: string, defaultValue: T): T => {
    try {
        const item = localStorage.getItem(key);
        return item ? JSON.parse(item) : defaultValue;
    } catch (error) {
        console.error(`Error reading from localStorage key “${key}”:`, error);
        return defaultValue;
    }
};

const saveToStorage = <T>(key: string, value: T): void => {
    try {
        const item = JSON.stringify(value);
        localStorage.setItem(key, item);
    } catch (error) {
        console.error(`Error saving to localStorage key “${key}”:`, error);
    }
};

// --- Products Service ---
const PRODUCTS_KEY = 'declutterProducts';

// Seed products if not present
if (!localStorage.getItem(PRODUCTS_KEY)) {
    saveToStorage(PRODUCTS_KEY, INITIAL_PRODUCTS);
}

export const getProducts = (): Product[] => {
    return getFromStorage<Product[]>(PRODUCTS_KEY, []);
};

export const getProductById = (id: string): Product | undefined => {
    const products = getProducts();
    return products.find(p => p.id === id);
};

export const addProduct = (productData: Omit<Product, 'id' | 'status' | 'createdAt'>): { success: boolean, message: string, product?: Product } => {
    const textToCheck = `${productData.name.toLowerCase()} ${productData.description.toLowerCase()}`;
    const foundBannedWord = BANNED_KEYWORDS.find(word => textToCheck.includes(word));

    if (foundBannedWord) {
        return {
            success: false,
            message: `Your listing contains a restricted word ("${foundBannedWord}") and cannot be published. This attempt has been flagged.`
        };
    }

    const products = getProducts();
    const newProduct: Product = {
        ...productData,
        id: `prod_${Date.now()}`,
        status: 'Available',
        createdAt: new Date().toISOString(),
    };
    const updatedProducts = [...products, newProduct];
    saveToStorage(PRODUCTS_KEY, updatedProducts);
    return { success: true, message: 'Item listed successfully!', product: newProduct };
};

export const updateProduct = (updatedProduct: Product): Product => {
    let products = getProducts();
    products = products.map(p => p.id === updatedProduct.id ? updatedProduct : p);
    saveToStorage(PRODUCTS_KEY, products);
    return updatedProduct;
};

export const deleteProduct = (productId: string): void => {
    let products = getProducts();
    products = products.filter(p => p.id !== productId);
    saveToStorage(PRODUCTS_KEY, products);
};


// --- Businesses Service ---
const BUSINESSES_KEY = 'declutterBusinesses';

// Seed businesses if not present
if (!localStorage.getItem(BUSINESSES_KEY)) {
    saveToStorage(BUSINESSES_KEY, INITIAL_BUSINESSES);
}

export const getBusinesses = (): Business[] => {
    return getFromStorage<Business[]>(BUSINESSES_KEY, []);
};

export const getBusinessByOwnerId = (ownerId: string): Business | undefined => {
    const businesses = getBusinesses();
    return businesses.find(b => b.ownerId === ownerId);
};

export const addBusiness = (businessData: Omit<Business, 'id' | 'status' | 'subscriptionStatus' | 'subscriptionDueDate'>): Business => {
    const businesses = getBusinesses();
    const newBusiness: Business = {
        ...businessData,
        id: `biz_${Date.now()}`,
        status: 'Pending',
        subscriptionStatus: 'Pending',
    };
    const updatedBusinesses = [...businesses, newBusiness];
    saveToStorage(BUSINESSES_KEY, updatedBusinesses);
    return newBusiness;
};

export const activatePartnerSubscription = (businessId: string): boolean => {
    let businesses = getBusinesses();
    const businessIndex = businesses.findIndex(b => b.id === businessId);
    if (businessIndex > -1) {
        const dueDate = new Date();
        dueDate.setDate(dueDate.getDate() + 30); // 30 days from now

        businesses[businessIndex] = {
            ...businesses[businessIndex],
            subscriptionStatus: 'Active',
            status: 'Verified',
            subscriptionDueDate: dueDate.toISOString().split('T')[0],
        };
        saveToStorage(BUSINESSES_KEY, businesses);
        return true;
    }
    return false;
};


// --- Transactions Service ---
const TRANSACTIONS_KEY = 'declutterTransactions';

export const getTransactions = (sellerId: string): Transaction[] => {
    const allTransactions = getFromStorage<Transaction[]>(TRANSACTIONS_KEY, []);
    return allTransactions.filter(t => t.sellerId === sellerId);
};

export const addTransaction = (product: Product): Transaction => {
    const allTransactions = getFromStorage<Transaction[]>(TRANSACTIONS_KEY, []);
    const commission = product.price * COMMISSION_RATE;
    const newTransaction: Transaction = {
        id: `txn_${Date.now()}`,
        productId: product.id,
        productName: product.name,
        sellerId: product.seller.id,
        amount: product.price,
        commission,
        netEarning: product.price - commission,
        date: new Date().toISOString(),
    };
    const updatedTransactions = [...allTransactions, newTransaction];
    saveToStorage(TRANSACTIONS_KEY, updatedTransactions);
    return newTransaction;
};

// --- Agreement Service ---
export const hasUserAgreed = (userId: string): boolean => {
    return getFromStorage<boolean>(`declutterAgreement_${userId}`, false);
};

export const setUserAgreement = (userId: string): void => {
    saveToStorage(`declutterAgreement_${userId}`, true);
};

// --- Wishlist Service ---
const getWishlistKey = (userId: string) => `declutterWishlist_${userId}`;

export const getWishlist = (userId: string): string[] => {
    return getFromStorage<string[]>(getWishlistKey(userId), []);
};

export const isProductInWishlist = (userId: string, productId: string): boolean => {
    const wishlist = getWishlist(userId);
    return wishlist.includes(productId);
};

export const addToWishlist = (userId: string, productId: string): void => {
    const wishlist = getWishlist(userId);
    if (!wishlist.includes(productId)) {
        const updatedWishlist = [...wishlist, productId];
        saveToStorage(getWishlistKey(userId), updatedWishlist);
    }
};

export const removeFromWishlist = (userId: string, productId: string): void => {
    let wishlist = getWishlist(userId);
    wishlist = wishlist.filter(id => id !== productId);
    saveToStorage(getWishlistKey(userId), wishlist);
};


// --- Reports Service ---
const REPORTS_KEY = 'declutterReports';

export const getReports = (): ItemReport[] => {
    return getFromStorage<ItemReport[]>(REPORTS_KEY, []);
};

export const addReport = (reportData: Omit<ItemReport, 'id' | 'date' | 'status'>): ItemReport => {
    const reports = getReports();
    const newReport: ItemReport = {
        ...reportData,
        id: `report_${Date.now()}`,
        date: new Date().toISOString(),
        status: 'Open',
    };
    const updatedReports = [...reports, newReport];
    saveToStorage(REPORTS_KEY, updatedReports);
    return newReport;
};

export const updateReportStatus = (reportId: string, status: 'Open' | 'Resolved'): void => {
    let reports = getReports();
    reports = reports.map(r => r.id === reportId ? { ...r, status } : r);
    saveToStorage(REPORTS_KEY, reports);
};


// --- Saved Searches Service ---
const SAVED_SEARCHES_KEY = 'declutterSavedSearches';

export const getSavedSearches = (userId: string): SavedSearch[] => {
    const allSearches = getFromStorage<SavedSearch[]>(SAVED_SEARCHES_KEY, []);
    return allSearches.filter(s => s.userId === userId);
};

export const addSavedSearch = (searchData: Omit<SavedSearch, 'id'>): SavedSearch => {
    const allSearches = getFromStorage<SavedSearch[]>(SAVED_SEARCHES_KEY, []);
    const newSearch: SavedSearch = {
        ...searchData,
        id: `search_${Date.now()}`,
    };
    const updatedSearches = [...allSearches, newSearch];
    saveToStorage(SAVED_SEARCHES_KEY, updatedSearches);
    return newSearch;
};

export const deleteSavedSearch = (userId: string, searchId: string): void => {
    let allSearches = getFromStorage<SavedSearch[]>(SAVED_SEARCHES_KEY, []);
    allSearches = allSearches.filter(s => !(s.id === searchId && s.userId === userId));
    saveToStorage(SAVED_SEARCHES_KEY, allSearches);
};

export const updateSavedSearchLastChecked = (userId: string, searchId: string): void => {
    let allSearches = getFromStorage<SavedSearch[]>(SAVED_SEARCHES_KEY, []);
    allSearches = allSearches.map(s => {
        if (s.id === searchId && s.userId === userId) {
            return { ...s, lastChecked: new Date().toISOString() };
        }
        return s;
    });
    saveToStorage(SAVED_SEARCHES_KEY, allSearches);
};