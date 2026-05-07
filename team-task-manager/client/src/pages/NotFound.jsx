import React from 'react';
import { Link } from 'react-router-dom';
import { Home, AlertCircle } from 'lucide-react';

const NotFound = () => {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
            <div className="text-center">
                <div className="inline-flex items-center justify-center w-24 h-24 bg-primary/10 text-primary rounded-full mb-8">
                    <AlertCircle size={48} />
                </div>
                <h1 className="text-6xl font-black text-gray-900 mb-4 tracking-tight">404</h1>
                <p className="text-xl text-gray-500 mb-12 max-w-md mx-auto">
                    Oops! The page you're looking for doesn't exist or has been moved.
                </p>
                <Link 
                    to="/dashboard" 
                    className="inline-flex items-center gap-2 bg-primary text-white px-8 py-4 rounded-2xl font-bold hover:bg-primary-dark transition-all shadow-lg shadow-primary/20"
                >
                    <Home size={20} />
                    Go to Dashboard
                </Link>
            </div>
        </div>
    );
};

export default NotFound;
