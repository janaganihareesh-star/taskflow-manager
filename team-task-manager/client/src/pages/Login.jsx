import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, Loader2, Sparkles, ArrowRight, Zap, Shield, Rocket } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import toast from 'react-hot-toast';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const res = await api.post('/auth/login', { email, password });
            login(res.data);
            toast.success('Logged in successfully.');
            navigate('/dashboard');
        } catch (error) {
            const errorMsg = error.response?.data?.message || 'Login failed. Please check your credentials.';
            toast.error(errorMsg);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-6 lg:p-12 bg-slate-50 relative overflow-hidden selection:bg-primary selection:text-white">
            {/* Ultra Advanced Background Decorations */}
            <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-blue-100/50 rounded-full blur-[120px] animate-morph"></div>
            <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px] animate-morph [animation-delay:2s]"></div>
            
            <div className="w-full max-w-[1280px] h-full lg:h-[800px] flex flex-col lg:flex-row bg-white/40 backdrop-blur-3xl rounded-[60px] border border-white/60 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.1)] overflow-hidden relative z-10">
                
                {/* Left Visual Panel - Mesh Gradient & Kinetic Design */}
                <div className="lg:w-[50%] mesh-gradient relative flex flex-col justify-center px-12 lg:px-20 py-20 text-white overflow-hidden">
                    <div className="absolute inset-0 bg-slate-900/20 backdrop-blur-[2px]"></div>
                    
                    {/* Animated Geometric Elements */}
                    <div className="absolute top-[20%] left-[-5%] w-40 h-40 border-[20px] border-white/5 rounded-full animate-float-slow"></div>
                    <div className="absolute bottom-[10%] right-[10%] w-60 h-60 border-[40px] border-white/5 rounded-[80px] rotate-45 animate-float-slow [animation-delay:1s]"></div>

                    <div className="relative z-10 max-w-lg">
                        <div className="flex items-center gap-4 mb-16 animate-slide-up">
                            <div className="w-16 h-16 bg-white rounded-3xl flex items-center justify-center shadow-[0_0_50px_rgba(255,255,255,0.4)] group hover:rotate-12 transition-transform duration-500">
                                <Sparkles className="text-primary w-10 h-10" />
                            </div>
                            <span className="text-4xl font-black tracking-tighter uppercase leading-none">TaskFlow <span className="text-blue-300">AI</span></span>
                        </div>

                        <h2 className="text-6xl lg:text-8xl font-black leading-[0.9] mb-10 animate-slide-up [animation-delay:0.1s] tracking-tighter">
                            Next-Gen <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-white italic">Workflow.</span>
                        </h2>
                        
                        <p className="text-xl text-white/70 font-bold leading-relaxed mb-16 animate-slide-up [animation-delay:0.2s] max-w-sm">
                            Experience the future of team management with AI-integrated precision.
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 animate-slide-up [animation-delay:0.3s]">
                            <div className="bg-white/10 backdrop-blur-xl border border-white/10 p-6 rounded-[32px] group hover:bg-white/20 transition-all duration-500 hover:-translate-y-2">
                                <div className="w-12 h-12 bg-blue-400/20 rounded-2xl flex items-center justify-center mb-4 text-blue-300 group-hover:scale-110 transition-transform">
                                    <Zap size={24} />
                                </div>
                                <h4 className="font-black text-xl mb-1 tracking-tight">AI Kinetic</h4>
                                <p className="text-sm font-bold text-white/50 leading-tight">Instant task optimization and intelligence.</p>
                            </div>
                            <div className="bg-white/10 backdrop-blur-xl border border-white/10 p-6 rounded-[32px] group hover:bg-white/20 transition-all duration-500 hover:-translate-y-2">
                                <div className="w-12 h-12 bg-blue-400/20 rounded-2xl flex items-center justify-center mb-4 text-blue-300 group-hover:scale-110 transition-transform">
                                    <Rocket size={24} />
                                </div>
                                <h4 className="font-black text-xl mb-1 tracking-tight">Hyper Scale</h4>
                                <p className="text-sm font-bold text-white/50 leading-tight">Built to handle global enterprise loads.</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Content Panel - High Fidelity Form */}
                <div className="flex-1 flex flex-col justify-center px-12 lg:px-24 py-20 bg-white/40">
                    <div className="max-w-md w-full mx-auto animate-slide-up [animation-delay:0.4s]">
                        <div className="mb-12">
                            <h2 className="text-5xl font-black text-slate-900 mb-4 tracking-tighter">Welcome Back</h2>
                            <p className="text-slate-500 font-bold text-lg">Please sign in to your TaskFlow dashboard.</p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-8">
                            <div className="space-y-6">
                                <div>
                                    <label className="block text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-3 ml-2">Email Address</label>
                                    <div className="relative group">
                                        <Mail className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-primary transition-colors" size={24} />
                                        <input
                                            type="email"
                                            required
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            className="input-premium pl-16"
                                            placeholder="Enter your email"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-3 ml-2">Password</label>
                                    <div className="relative group">
                                        <Lock className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-primary transition-colors" size={24} />
                                        <input
                                            type={showPassword ? 'text' : 'password'}
                                            required
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            className="input-premium pl-16 pr-16"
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

                            <div className="flex items-center justify-between px-2">
                                <label className="flex items-center gap-3 cursor-pointer group">
                                    <div className="relative w-6 h-6 flex items-center justify-center">
                                        <input type="checkbox" className="peer absolute inset-0 opacity-0 cursor-pointer" />
                                        <div className="w-full h-full border-2 border-slate-200 rounded-lg peer-checked:bg-primary peer-checked:border-primary transition-all duration-300"></div>
                                        <div className="absolute text-white opacity-0 peer-checked:opacity-100 transition-opacity">
                                            <Shield size={14} fill="currentColor" />
                                        </div>
                                    </div>
                                    <span className="text-sm font-black text-slate-600">Keep me logged in</span>
                                </label>
                                <a href="#" className="text-sm font-black text-primary hover:text-slate-900 transition-colors uppercase tracking-widest">Reset Password?</a>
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
                                        Sign In to Workspace <ArrowRight size={24} />
                                    </span>
                                )}
                            </button>

                            <div className="pt-10 text-center">
                                <p className="text-slate-500 font-bold">
                                    Don't have an account?{' '}
                                    <Link to="/signup" className="text-primary font-black hover:underline underline-offset-8">
                                        Create Free Account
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

export default Login;
