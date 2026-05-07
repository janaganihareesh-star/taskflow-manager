import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Sparkles } from 'lucide-react';

const ProtectedRoute = ({ adminOnly = false }) => {
    const { user, loading, isAdmin } = useAuth();

    if (loading) return (
        <div className="flex flex-col items-center justify-center h-screen bg-[#F8FAFC]">
            <div className="relative">
                <div className="animate-spin rounded-full h-24 w-24 border-t-4 border-b-4 border-primary"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                    <Sparkles className="text-primary animate-pulse" size={32} />
                </div>
            </div>
            <p className="mt-8 text-slate-400 font-black uppercase tracking-[0.3em] text-xs animate-pulse">Initializing Terminal</p>
        </div>
    );

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    if (adminOnly && !isAdmin) {
        return <Navigate to="/dashboard" replace />;
    }

    return <Outlet />;
};

export default ProtectedRoute;
