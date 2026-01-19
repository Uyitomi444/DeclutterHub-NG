
export type OrderStatus = 'Pending Payment' | 'In Escrow' | 'Awaiting Confirmation' | 'Completed' | 'Disputed' | 'Failed';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  images: string[];
  condition: 'New' | 'Fairly Used';
  seller: {
    id: string; // User ID
    name: string; // User Name
    businessId?: string;
    businessName?: string;
  };
  state: string;
  status: 'Available' | 'Sold';
  createdAt: string;
}

export interface Business {
  id: string;
  name: string;
  instagramHandle: string;
  category: string[];
  description: string;
  contact: {
    phone?: string;
    whatsapp?: string;
    email: string;
  };
  logoUrl: string;
  state: string;
  status: 'Pending' | 'Verified' | 'Suspended';
  ownerId: string;
  commissionRate?: number;
  subscriptionStatus: 'Pending' | 'Active' | 'Expired';
  subscriptionDueDate?: string;
}

export interface Category {
  name: string;
  slug: string;
  imageUrl: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'user' | 'super-admin' | 'moderator' | 'finance-admin';
  createdAt: string;
  profilePictureUrl?: string;
  status: 'Active' | 'Suspended' | 'Banned' | 'Deactivated';
  commissionRate?: number;
  state?: string;
  strikes?: number;
}

export interface Order {
  id: string;
  productId: string;
  productName: string;
  productImage: string;
  buyerId: string;
  sellerId: string;
  sellerName: string;
  sellerType: 'Individual' | 'Business';
  amount: number;
  commission: number;
  status: OrderStatus;
  date: string;
  transactionId?: string;
  paymentMethod?: 'Paystack' | 'Bank Transfer' | 'Cash on Delivery' | 'Card' | 'USSD';
}

export interface Transaction {
    id: string;
    productId: string;
    productName: string;
    sellerId: string;
    amount: number;
    commission: number;
    netEarning: number;
    date: string;
}

export interface Notification {
  id: number;
  message: string;
  type: 'success' | 'error' | 'info';
}

export interface Chat {
  id: string;
  productId: string;
  productName: string;
  productImage: string;
  buyerId: string;
  sellerId: string;
  lastMessage: string;
  timestamp: string;
}

export interface Message {
  id: string;
  chatId: string;
  senderId: string;
  text: string;
  timestamp: string;
}

export interface Inspection {
  id: string;
  productId: string;
  buyerId: string;
  sellerId: string;
  scheduledDate: string;
  status: 'Requested' | 'Confirmed' | 'Completed' | 'Cancelled';
}

export interface Dispute {
  id: string;
  orderId: string;
  reason: string;
  status: 'Open' | 'Resolved';
  date: string;
  productName: string;
}

export interface ItemReport {
  id: string;
  productId: string;
  productName: string;
  reason: 'Prohibited Item' | 'Scam / Fraud' | 'Inaccurate Description' | 'Sold Elsewhere' | 'Other';
  comments: string;
  reporterId: string;
  date: string;
  status: 'Open' | 'Resolved';
}

export interface SavedSearch {
  id: string;
  userId: string;
  name: string;
  params: {
    q?: string;
    category?: string;
    state?: string;
    condition?: string;
    minPrice?: string;
    maxPrice?: string;
  };
  lastChecked: string;
}