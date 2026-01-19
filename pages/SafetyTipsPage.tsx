import React from 'react';
import { ShieldCheck, Users, MapPin, MessageCircle, AlertTriangle } from 'lucide-react';

// Fix: Redefined component with a separate props interface and React.FC for better type safety and clarity, resolving issues with the missing 'children' prop.
interface TipCardProps {
    icon: React.ElementType;
    title: string;
    children: React.ReactNode;
}

const TipCard: React.FC<TipCardProps> = ({ icon: Icon, title, children }) => (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md border border-gray-200 dark:border-gray-700">
        <div className="flex items-center gap-4">
            <Icon className="h-8 w-8 text-accent flex-shrink-0" />
            <h3 className="text-xl font-semibold font-serif">{title}</h3>
        </div>
        <div className="mt-4 text-secondary-light dark:text-secondary-dark space-y-2">
            {children}
        </div>
    </div>
);

const SafetyTipsPage: React.FC = () => {
  return (
    <div className="bg-background-light dark:bg-background-dark py-16 sm:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        <div className="text-center">
            <ShieldCheck className="mx-auto h-16 w-16 text-accent" />
            <h1 className="mt-4 text-4xl sm:text-5xl font-serif font-bold">Safe Buying & Selling</h1>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-secondary-light dark:text-secondary-dark">
                Your safety is our top priority. Follow these tips to ensure a secure and pleasant experience on DeclutterHub NG.
            </p>
        </div>
        
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
            <TipCard icon={Users} title="Meet Safely">
                <p>Always arrange to meet in a bright, public place with people around, like a coffee shop, shopping mall, or a police station lobby.</p>
                <p>Inform a friend or family member about your plans, including where you're going and who you're meeting.</p>
            </TipCard>
            
            <TipCard icon={MapPin} title="Buy Local">
                <p>Prioritize transactions with sellers within your state. This makes it easier to inspect items in person before you commit to buying.</p>
                <p>Avoid complicated, long-distance shipping arrangements, especially for high-value items.</p>
            </TipCard>

            <TipCard icon={MessageCircle} title="Communicate Wisely">
                <p>Keep all conversations within the DeclutterHub chat system until you are ready to meet. This creates a record of your discussion.</p>
                <p>Never share personal financial information like your bank account number, BVN, or credit card details in the chat.</p>
            </TipCard>

            <TipCard icon={AlertTriangle} title="Inspect and Verify">
                <p>Thoroughly inspect the item to ensure it matches the seller's description and photos. For gadgets, test them to make sure they work.</p>
                <p>Do not feel pressured to buy if the item isn't what you expected. It's okay to walk away.</p>
            </TipCard>
        </div>

        <div className="mt-16 text-center bg-red-50 dark:bg-red-900/50 p-8 rounded-lg border border-red-200 dark:border-red-800">
            <h2 className="text-2xl font-bold text-red-800 dark:text-red-200">Red Flags to Watch For</h2>
            <ul className="mt-4 text-red-700 dark:text-red-300 space-y-2 max-w-lg mx-auto text-left list-disc list-inside">
                <li>Sellers who refuse to meet in a public place.</li>
                <li>Pressure to make payments before you've seen the item.</li>
                <li>Requests to move the conversation to other apps immediately.</li>
                <li>Deals that seem "too good to be true."</li>
            </ul>
            <p className="mt-6 font-semibold">If you encounter any suspicious activity, please use the "Report Item" or "Report Seller" button and contact our support team immediately.</p>
        </div>
      </div>
    </div>
  );
};

export default SafetyTipsPage;