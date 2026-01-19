
import React from 'react';
import { Shield } from 'lucide-react';

const Notice: React.FC = () => (
    <div className="bg-blue-50 dark:bg-blue-900/50 border-l-4 border-blue-500 text-blue-800 dark:text-blue-200 p-4 rounded-r-lg flex items-center">
        <Shield className="h-6 w-6 mr-3 flex-shrink-0" />
        <div>
            <p className="font-bold">Safety Tip!</p>
            <p className="text-sm">
                Always try to buy from sellers within your state. This allows you to inspect items physically before making payment.
            </p>
        </div>
    </div>
);
export default Notice;
