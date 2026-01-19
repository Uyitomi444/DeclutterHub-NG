
import React from 'react';
import { X, LogOut } from 'lucide-react';

interface LogoutConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

const LogoutConfirmationModal: React.FC<LogoutConfirmationModalProps> = ({ isOpen, onClose, onConfirm }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[70] bg-black bg-opacity-60 flex items-center justify-center p-4" onClick={onClose}>
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl w-full max-w-sm p-6 text-center" onClick={e => e.stopPropagation()}>
                <LogOut className="mx-auto h-12 w-12 text-accent" />
                <h2 className="text-xl font-bold mt-4 mb-2">Confirm Logout</h2>
                <p className="text-secondary-light dark:text-secondary-dark mb-6">Are you sure you want to log out?</p>
                <div className="flex justify-center gap-4">
                    <button onClick={onClose} className="py-2 px-6 border rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 transition">Cancel</button>
                    <button onClick={onConfirm} className="py-2 px-6 bg-red-600 text-white rounded-md hover:bg-red-700 transition">Log Out</button>
                </div>
            </div>
        </div>
    );
};

export default LogoutConfirmationModal;