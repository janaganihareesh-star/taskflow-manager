import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, User, Loader2, Sparkles, ArrowRight, ShieldCheck, Check, Cpu, Globe, Zap } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import toast from 'react-hot-toast';

const Signup = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        role: 'member'
    });
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const res = await api.post('/auth/signup', formData);
            login(res.data);
            toast.success('Workspace Initialization Successful.');
            navigate('/dashboard');
        } catch (error) {
            const errorMsg = error.response?.data?.message || error.response?.data?.errors?.[0]?.msg || 'System Initialization Failed';
            toast.error(errorMsg);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-6 lg:p-12 bg-slate-50 relative overflow-hidden selection:bg-primary selection:text-white">
            {/* Morphing Backgrounds */}
            <div className="absolute top-[-20%] right-[-10%] w-[800px] h-[800px] bg-blue-100/40 rounded-full blur-[120px] animate-morph"></div>
            <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-primary/5 rounded-full blur-[100px] animate-morph [animation-delay:3s]"></div>

            <div className="w-full max-w-[1280px] h-full lg:min-h-[850px] flex flex-col lg:flex-row bg-white/40 backdrop-blur-3xl rounded-[60px] border border-white/60 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.1)] overflow-hidden relative z-10">
                
                {/* Left Panel - Information Architecture */}
                <div className="hidden lg:flex lg:w-[45%] mesh-gradient relative flex-col justify-center px-16 text-white overflow-hidden">
                    <div className="absolute inset-0 bg-slate-900/30 backdrop-blur-[1px]"></div>
                    
                    <div className="relative z-10">
                        <div className="flex items-center gap-4 mb-16 animate-slide-up">
                            <div className="w-14 h-14 bg-white/10 backdrop-blur-2xl border border-white/20 rounded-2xl flex items-center justify-center shadow-2xl group hover:rotate-12 transition-transform">
                                <Sparkles className="text-blue-300 w-8 h-8" />
                            </div>
                            <span className="text-2xl font-black tracking-tighter uppercase leading-none">TaskFlow AI</span>
                        </div>

                        <h2 className="text-6xl font-black leading-[0.9] mb-12 animate-slide-up [animation-delay:0.1s] tracking-tighter">
                            Architect <br />
                            <span className="text-blue-200 italic">your legacy.</span>
                        </h2>
                        
                        <div className="space-y-8 mt-12 animate-slide-up [animation-delay:0.2s]">
                            {[
                                { icon: Cpu, text: 'Neural Task Processing', sub: 'AI-driven priority analysis' },
                                { icon: Globe, text: 'Distributed Workspace', sub: 'Real-time global synchronization' },
                                { icon: Zap, text: 'High-Frequency Ops', sub: 'Millisecond-level status updates' }
                            ].map((item, idx) => (
                                <div key={idx} className="flex items-center gap-5 group">
                                    <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center text-blue-300 border border-white/10 group-hover:bg-white/20 transition-all">
                                        <item.icon size={24} />
                                    </div>
                                    <div>
                                        <p className="text-xl font-black tracking-tight">{item.text}</p>
                                        <p className="text-sm font-bold text-white/50">{item.sub}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Right Panel - Form Interface */}
                <div className="flex-1 flex flex-col justify-center px-10 lg:px-24 py-20 bg-white/40">
                    <div className="max-w-xl w-full mx-auto animate-slide-up [animation-delay:0.3s]">
                        <div className="mb-12 text-center lg:text-left">
                            <h2 className="text-5xl font-black text-slate-900 mb-4 tracking-tighter">Create Account</h2>
                            <p className="text-slate-500 font-bold text-lg">Join TaskFlow and scale your team's output.</p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-8">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="md:col-span-2">
                                    <label className="block text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-3 ml-2">Full Name</label>
                                    <div className="relative group">
                                        <User className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-primary transition-colors" size={24} />
                                        <input
                                            type="text"
                                            name="name"
                                            required
                                            value={formData.name}
                                            onChange={handleChange}
                                            className="input-premium pl-16"
                                            placeholder="Enter your name"
                                        />
                                    </div>
                                </div>

                                <div className="md:col-span-2">
                                    <label className="block text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-3 ml-2">Email Address</label>
                                    <div className="relative group">
                                        <Mail className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-primary transition-colors" size={24} />
                                        <input
                                            type="email"
                                            name="email"
                                            required
                                            value={formData.email}
                                            onChange={handleChange}
                                            className="input-premium pl-16"
                                            placeholder="name@company.com"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-3 ml-2">Account Role</label>
                                    <div className="relative group">
                                        <ShieldCheck className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-primary transition-colors" size={24} />
                                        <select
                                            name="role"
                                            value={formData.role}
                                            onChange={handleChange}
                                            className="input-premium pl-16 appearance-none font-black text-slate-700"
                                        >
                                            <option value="member">Team Member</option>
                                            <option value="admin">Project Admin</option>
                                        </select>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-3 ml-2">Password</label>
                                    <div className="relative group">
                                        <Lock className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-primary transition-colors" size={24} />
                                        <input
                                            type={showPassword ? 'text' : 'password'}
                                            name="password"
                                            required
                                            minLength={6}
                                            value={formData.password}
                                            onChange={handleChange}
                                            className="input-premium pl-16 pr-12"
                                            placeholder="••••••••"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-300 hover:text-slate-600 transition-colors"
                                        >
                                            {showPassword ? <EyeOff size={24} /> : <Eye size={24} />}
                                        </button>
                                    </div>
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="btn-primary-gradient w-full py-6 text-xl"
                            >
                                {loading ? (
                                    <Loader2 className="animate-spin" size={28} />
                                ) : (
                                    <span className="flex items-center gap-3">
                                        Create Free Account <ArrowRight size={24} />
                                    </span>
                                )}
                            </button>

                            <div className="pt-8 text-center">
                                <p className="text-slate-500 font-bold">
                                    Already have an account?{' '}
                                    <Link to="/login" className="text-primary font-black hover:underline underline-offset-8">
                                        Sign In Instead
                                    </Link>
                                </p>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Signup;
