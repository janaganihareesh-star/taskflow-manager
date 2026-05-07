import React, { useState } from 'react';
import { Link, useLocation, Outlet, useNavigate } from 'react-router-dom';
import { 
    LayoutDashboard, 
    Briefcase, 
    CheckSquare, 
    Settings, 
    LogOut, 
    Menu, 
    X, 
    Bell, 
    Search, 
    User as UserIcon,
    ChevronRight,
    HelpCircle,
    Sparkles,
    Zap,
    Cpu,
    Command
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import ChatBot from './ChatBot';

const Layout = () => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const location = useLocation();
    const { user, logout, isAdmin } = useAuth();
    const navigate = useNavigate();

    const navigation = [
        { name: 'Projects', path: '/projects', icon: Briefcase },
    ];

    const isActive = (path) => location.pathname === path;

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div className="flex h-screen bg-slate-50 relative overflow-hidden font-sans selection:bg-primary selection:text-white">
            {/* Ultra Background Decorations */}
            <div className="absolute top-0 right-0 w-[1000px] h-[1000px] bg-primary/5 rounded-full blur-[150px] -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>

            {/* Premium Dark Sidebar */}
            <aside 
                className={`fixed lg:static inset-y-0 left-0 z-50 w-80 bg-slate-950 text-white transform transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] lg:translate-x-0 ${
                    isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
                }`}
            >
                <div className="h-full flex flex-col p-8">
                    {/* Sidebar Brand */}
                    <Link to="/dashboard" className="flex items-center gap-4 mb-16 px-2 group cursor-pointer">
                        <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-[0_0_40px_rgba(255,255,255,0.2)] group-hover:rotate-12 transition-transform">
                            <Sparkles className="text-primary w-8 h-8" />
                        </div>
                        <div>
                            <h1 className="text-2xl font-black tracking-tighter leading-none">TaskFlow</h1>
                            <div className="flex items-center gap-1.5 mt-1">
                                <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-pulse"></div>
                                <span className="text-[10px] font-black text-blue-400/60 uppercase tracking-[0.2em]">AI Active</span>
                            </div>
                        </div>
                    </Link>

                    {/* Navigation Menu */}
                    <nav className="flex-1 space-y-4">
                        <p className="text-[10px] font-black text-white/30 uppercase tracking-[0.3em] mb-6 px-4">Main Menu</p>
                        {navigation.map((item) => (
                            <Link
                                key={item.name}
                                to={item.path}
                                onClick={() => setIsSidebarOpen(false)}
                                className={`flex items-center justify-between px-6 py-5 rounded-[24px] transition-all duration-500 group relative overflow-hidden ${
                                    isActive(item.path) 
                                        ? 'bg-white text-slate-950 shadow-2xl shadow-white/10 scale-[1.02]' 
                                        : 'hover:bg-white/5 text-white/50 hover:text-white'
                                }`}
                            >
                                {isActive(item.path) && (
                                    <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-primary"></div>
                                )}
                                <div className="flex items-center gap-4 relative z-10">
                                    <item.icon size={22} className={isActive(item.path) ? 'text-primary' : 'text-white/40 group-hover:text-white'} />
                                    <span className="font-black text-sm uppercase tracking-widest">{item.name}</span>
                                </div>
                                {isActive(item.path) && <ChevronRight size={18} className="text-slate-400" />}
                            </Link>
                        ))}

                        <div className="pt-10">
                            <p className="text-[10px] font-black text-white/30 uppercase tracking-[0.3em] mb-6 px-4">Settings</p>
                            <Link 
                                to="/preferences"
                                onClick={() => setIsSidebarOpen(false)}
                                className={`flex items-center justify-between px-6 py-5 rounded-[24px] transition-all duration-500 group relative overflow-hidden ${
                                    isActive('/preferences') 
                                        ? 'bg-white text-slate-950 shadow-2xl shadow-white/10 scale-[1.02]' 
                                        : 'hover:bg-white/5 text-white/50 hover:text-white'
                                }`}
                            >
                                {isActive('/preferences') && (
                                    <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-primary"></div>
                                )}
                                <div className="flex items-center gap-4 relative z-10">
                                    <Settings size={22} className={isActive('/preferences') ? 'text-primary' : 'text-white/40 group-hover:text-white'} />
                                    <span className="font-black text-sm uppercase tracking-widest">Preferences</span>
                                </div>
                                {isActive('/preferences') && <ChevronRight size={18} className="text-slate-400" />}
                            </Link>
                        </div>
                    </nav>

                    {/* User Profile Area */}
                    <div className="pt-10 border-t border-white/5 mt-10">
                        <div className="bg-white/5 rounded-[32px] p-6 group hover:bg-white/10 transition-all cursor-default">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-400 to-primary flex items-center justify-center font-black text-sm shadow-lg group-hover:scale-110 transition-transform">
                                    {user?.name?.split(' ').map(n => n[0]).join('')}
                                </div>
                                <div>
                                    <h4 className="font-black text-sm tracking-tight text-white group-hover:text-blue-300 transition-colors">{user?.name}</h4>
                                    <p className="text-[10px] font-black text-white/40 uppercase tracking-tighter mt-0.5">{user?.role} / ID: {user?._id?.slice(-4)}</p>
                                </div>
                            </div>
                            <button 
                                onClick={handleLogout}
                                className="w-full flex items-center justify-center gap-3 py-4 bg-white/5 hover:bg-red-500/10 hover:text-red-400 text-white/40 rounded-2xl transition-all font-black text-[10px] uppercase tracking-widest"
                            >
                                <LogOut size={16} />
                                Sign Out
                            </button>
                        </div>
                    </div>
                </div>
            </aside>

            {/* Main Application Area */}
            <main className="flex-1 flex flex-col min-w-0 relative h-full">
                {/* Ultra Header */}
                <header className="h-28 bg-white/70 backdrop-blur-3xl border-b border-slate-100 flex items-center justify-between px-8 lg:px-12 sticky top-0 z-40">
                    <div className="flex items-center gap-8 flex-1">
                        <button 
                            className="lg:hidden p-4 bg-slate-50 text-slate-400 rounded-2xl hover:text-primary transition-all"
                            onClick={() => setIsSidebarOpen(true)}
                        >
                            <Menu size={24} />
                        </button>
                        
                        <div className="hidden md:flex items-center gap-4 px-6 py-4 bg-slate-50/50 rounded-2xl border border-slate-100 flex-1 max-w-lg group focus-within:bg-white focus-within:shadow-xl focus-within:shadow-primary/5 transition-all">
                            <Command size={18} className="text-slate-300 group-focus-within:text-primary transition-colors" />
                            <input 
                                type="text" 
                                placeholder="Universal Search (⌘+K)" 
                                className="bg-transparent border-none focus:ring-0 text-sm font-bold text-slate-700 w-full placeholder:text-slate-400"
                            />
                        </div>
                    </div>

                    <div className="flex items-center gap-6">
                        <button className="relative p-4 text-slate-400 hover:text-primary bg-slate-50/50 rounded-2xl transition-all group">
                            <Bell size={24} className="group-hover:rotate-12 transition-transform" />
                            <span className="absolute top-4 right-4 w-2.5 h-2.5 bg-primary border-4 border-white rounded-full"></span>
                        </button>
                        <div className="h-10 w-[2px] bg-slate-100"></div>
                        <div className="flex items-center gap-4 pl-2">
                            <div className="hidden lg:block text-right">
                                <p className="text-sm font-black text-slate-900 tracking-tight">{user?.name}</p>
                                <p className="text-[10px] font-black text-primary uppercase tracking-[0.2em] mt-0.5">Level 9 Admin</p>
                            </div>
                            <div className="w-14 h-14 bg-slate-50 rounded-[20px] flex items-center justify-center text-slate-400 hover:bg-primary/10 hover:text-primary transition-all cursor-pointer border border-slate-100">
                                <UserIcon size={24} />
                            </div>
                        </div>
                    </div>
                </header>

                {/* Content Terminal */}
                <div className="flex-1 overflow-y-auto p-8 lg:p-16 custom-scrollbar relative">
                    <div className="max-w-[1600px] mx-auto">
                        <Outlet />
                    </div>
                </div>

                <ChatBot />
            </main>

            {/* Mobile Sidebar Overlay */}
            {isSidebarOpen && (
                <div 
                    className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-[45] lg:hidden"
                    onClick={() => setIsSidebarOpen(false)}
                />
            )}
        </div>
    );
};

export default Layout;
