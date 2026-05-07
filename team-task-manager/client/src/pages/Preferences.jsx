import React, { useState } from 'react';
import { 
    User, 
    Bell, 
    Lock, 
    Palette, 
    Globe, 
    Shield, 
    Sparkles, 
    Save,
    Moon,
    Sun,
    Monitor
} from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

const Preferences = () => {
    const { user } = useAuth();
    const [loading, setLoading] = useState(false);
    const [settings, setSettings] = useState({
        notifications: true,
        darkMode: false,
        emailUpdates: true,
        language: 'English',
        theme: 'System'
    });

    const handleSave = () => {
        setLoading(true);
        // Simulate API call
        setTimeout(() => {
            toast.success('Preferences synchronized successfully.');
            setLoading(false);
        }, 800);
    };

    return (
        <div className="space-y-12 animate-slide-up pb-20">
            {/* Header */}
            <div className="space-y-2">
                <h1 className="text-xl font-black text-slate-400 uppercase tracking-[0.4em] mb-4">Settings</h1>
                <h2 className="text-5xl font-black text-slate-900 tracking-tighter leading-none">
                    User <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-indigo-600">Preferences</span>
                </h2>
                <p className="text-slate-500 font-bold text-lg mt-4">Customize your TaskFlow interface and notification protocols.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                {/* Profile Section */}
                <div className="lg:col-span-4 space-y-10">
                    <div className="bg-white p-10 rounded-[48px] border border-slate-100 shadow-sm text-center">
                        <div className="w-32 h-32 bg-gradient-to-br from-primary to-blue-600 rounded-[40px] flex items-center justify-center mx-auto mb-6 text-white text-4xl font-black shadow-2xl shadow-primary/30">
                            {user?.name?.split(' ').map(n => n[0]).join('')}
                        </div>
                        <h3 className="text-2xl font-black text-slate-900 tracking-tight">{user?.name}</h3>
                        <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px] mt-2">{user?.role} Account</p>
                        <div className="mt-8 pt-8 border-t border-slate-50 grid grid-cols-2 gap-4">
                            <div className="p-4 bg-slate-50 rounded-3xl">
                                <p className="text-[10px] font-black text-slate-300 uppercase tracking-tighter mb-1">Status</p>
                                <p className="text-xs font-black text-emerald-500 uppercase tracking-widest">Active</p>
                            </div>
                            <div className="p-4 bg-slate-50 rounded-3xl">
                                <p className="text-[10px] font-black text-slate-300 uppercase tracking-tighter mb-1">Security</p>
                                <p className="text-xs font-black text-blue-500 uppercase tracking-widest">High</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-slate-950 p-10 rounded-[48px] text-white overflow-hidden relative group">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-bl-[100px] -translate-y-4 translate-x-4"></div>
                        <h4 className="text-xl font-black mb-4 relative z-10">AI Pro Feature</h4>
                        <p className="text-white/50 font-medium text-sm mb-8 relative z-10">Your account is enhanced with Llama 3.1 Neural processing for optimal task management.</p>
                        <button className="w-full py-4 bg-white/10 hover:bg-white/20 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] transition-all relative z-10 border border-white/10">
                            View AI Analytics
                        </button>
                    </div>
                </div>

                {/* Settings Form */}
                <div className="lg:col-span-8 bg-white p-12 rounded-[56px] border border-slate-100 shadow-sm space-y-12">
                    {/* Appearance */}
                    <section className="space-y-8">
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl">
                                <Palette size={24} />
                            </div>
                            <h3 className="text-2xl font-black text-slate-900 tracking-tight">Appearance</h3>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {[
                                { name: 'Light', icon: Sun },
                                { name: 'Dark', icon: Moon },
                                { name: 'System', icon: Monitor }
                            ].map((mode) => (
                                <button 
                                    key={mode.name}
                                    onClick={() => setSettings({...settings, theme: mode.name})}
                                    className={`p-6 rounded-[32px] border-2 transition-all flex flex-col items-center gap-4 ${
                                        settings.theme === mode.name 
                                            ? 'border-primary bg-primary/5 text-primary' 
                                            : 'border-slate-100 bg-slate-50 text-slate-400 hover:border-slate-200'
                                    }`}
                                >
                                    <mode.icon size={32} />
                                    <span className="font-black text-[10px] uppercase tracking-widest">{mode.name}</span>
                                </button>
                            ))}
                        </div>
                    </section>

                    {/* Notifications */}
                    <section className="space-y-8 pt-12 border-t border-slate-50">
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-amber-50 text-amber-600 rounded-2xl">
                                <Bell size={24} />
                            </div>
                            <h3 className="text-2xl font-black text-slate-900 tracking-tight">Notifications</h3>
                        </div>

                        <div className="space-y-6">
                            {[
                                { id: 'notifications', label: 'Push Notifications', sub: 'Receive real-time alerts on your browser' },
                                { id: 'emailUpdates', label: 'Email Reports', sub: 'Weekly efficiency summaries and task updates' }
                            ].map((item) => (
                                <div key={item.id} className="flex items-center justify-between p-6 bg-slate-50 rounded-[32px] border border-slate-100">
                                    <div>
                                        <p className="font-black text-slate-800 tracking-tight">{item.label}</p>
                                        <p className="text-xs font-bold text-slate-400 mt-1">{item.sub}</p>
                                    </div>
                                    <button 
                                        onClick={() => setSettings({...settings, [item.id]: !settings[item.id]})}
                                        className={`w-14 h-8 rounded-full relative transition-all duration-500 ${
                                            settings[item.id] ? 'bg-primary' : 'bg-slate-300'
                                        }`}
                                    >
                                        <div className={`absolute top-1 w-6 h-6 bg-white rounded-full transition-all duration-500 shadow-sm ${
                                            settings[item.id] ? 'left-7' : 'left-1'
                                        }`}></div>
                                    </button>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Footer Actions */}
                    <div className="pt-8 flex justify-end">
                        <button 
                            onClick={handleSave}
                            disabled={loading}
                            className="btn-primary-gradient px-12 py-5 text-base flex items-center gap-3"
                        >
                            {loading ? (
                                <span className="animate-spin rounded-full h-5 w-5 border-2 border-white/30 border-t-white"></span>
                            ) : (
                                <>
                                    <Save size={20} />
                                    Synchronize Settings
                                </>
                            )}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Preferences;
