
import React, { useState, useEffect } from 'react';
import * as storage from '../../services/storageService';
import { ItemReport } from '../../types';
import { AlertTriangle, CheckCircle } from 'lucide-react';

const ItemReportsManagementPage = () => {
    const [reports, setReports] = useState<ItemReport[]>([]);

    useEffect(() => {
        setReports(storage.getReports());
    }, []);
    
    const handleResolve = (reportId: string) => {
        storage.updateReportStatus(reportId, 'Resolved');
        setReports(storage.getReports());
    };

    return (
        <div>
            <h1 className="text-3xl font-bold font-serif text-primary-light dark:text-primary-dark mb-8">Item Reports Management</h1>
            <div className="space-y-6">
                {reports.length > 0 ? reports.map(report => (
                    <div key={report.id} className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md border border-gray-200 dark:border-gray-700">
                        <div className="flex justify-between items-start">
                            <div>
                                <div className="flex items-center gap-3">
                                    <span className={`px-3 py-1 text-xs font-semibold rounded-full ${report.status === 'Open' ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'}`}>
                                        {report.status}
                                    </span>
                                    <p className="font-mono text-sm text-secondary-light dark:text-secondary-dark">ID: {report.id}</p>
                                </div>
                                <h2 className="text-xl font-bold mt-2">{report.reason}</h2>
                                <p className="text-sm text-secondary-light dark:text-secondary-dark">Product: <span className="font-medium text-primary-light dark:text-primary-dark">{report.productName} ({report.productId})</span></p>
                                {report.comments && <blockquote className="mt-2 pl-4 border-l-4 border-gray-300 dark:border-gray-600 italic text-sm">"{report.comments}"</blockquote>}
                            </div>
                            <div className="text-right">
                                <p className="text-sm font-medium">{new Date(report.date).toLocaleDateString()}</p>
                                <p className="text-xs text-secondary-light dark:text-secondary-dark">By: {report.reporterId}</p>
                            </div>
                        </div>
                         <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700 flex justify-end">
                            {report.status === 'Open' && (
                                 <button onClick={() => handleResolve(report.id)} className="flex items-center gap-2 py-2 px-4 rounded-md text-sm font-semibold bg-green-600 text-white hover:bg-green-700">
                                     <CheckCircle size={16} /> Mark as Resolved
                                 </button>
                            )}
                        </div>
                    </div>
                )) : (
                    <div className="text-center py-16 border-2 border-dashed rounded-lg">
                        <AlertTriangle className="mx-auto h-12 w-12 text-gray-400" />
                        <h3 className="mt-2 text-xl font-medium text-primary-light dark:text-primary-dark">No Item Reports</h3>
                        <p className="mt-1 text-sm text-secondary-light dark:text-secondary-dark">All listings appear to be in order.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ItemReportsManagementPage;
