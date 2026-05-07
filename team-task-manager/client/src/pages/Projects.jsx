import React, { useState, useEffect, Fragment } from 'react';
import { Link } from 'react-router-dom';
import { 
    Plus, 
    Briefcase, 
    Users, 
    MoreVertical, 
    ArrowRight,
    Search,
    Filter,
    X,
    Loader2,
    Sparkles,
    LayoutGrid,
    ChevronRight,
    Zap,
    Clock
} from 'lucide-react';
import { Dialog, Transition } from '@headlessui/react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import Skeleton from '../components/Skeleton';

const Projects = () => {
    const [projects, setProjects] = useState([]);
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isCreating, setIsCreating] = useState(false);
    const { isAdmin } = useAuth();

    const [formData, setFormData] = useState({
        title: '',
        description: '',
        members: []
    });

    useEffect(() => {
        fetchProjects();
        if (isAdmin) fetchUsers();
    }, [isAdmin]);

    const fetchProjects = async () => {
        try {
            const res = await api.get('/projects');
            setProjects(res.data);
        } catch (error) {
            toast.error('Repository sync failed.');
        } finally {
            setLoading(false);
        }
    };

    const fetchUsers = async () => {
        try {
            const res = await api.get('/users');
            setUsers(res.data);
        } catch (error) {
            console.error('Operator sync failed.');
        }
    };

    const handleCreateProject = async (e) => {
        e.preventDefault();
        setIsCreating(true);
        try {
            await api.post('/projects', formData);
            toast.success('New project repository initialized.');
            setIsModalOpen(false);
            setFormData({ title: '', description: '', members: [] });
            fetchProjects();
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to initialize project.');
        } finally {
            setIsCreating(false);
        }
    };

    const getInitials = (name) => name.split(' ').map(n => n[0]).join('').toUpperCase();

    if (loading) return <ProjectsSkeleton />;

    return (
        <div className="space-y-10 animate-slide-up pb-20">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
                <div>
                    <div className="flex items-center gap-2 text-primary font-black uppercase tracking-widest text-xs mb-4">
                        <LayoutGrid size={16} />
                        Project Hub
                    </div>
                    <h1 className="text-5xl font-black text-slate-900 tracking-tighter leading-none">Your Projects</h1>
                    <p className="text-slate-500 font-medium text-lg mt-3">Orchestrate your team's workflow across multiple projects.</p>
                </div>
                {isAdmin && (
                    <button 
                        onClick={() => setIsModalOpen(true)}
                        className="btn-primary-gradient px-8 py-4 text-sm"
                    >
                        <Plus size={22} />
                        New Project
                    </button>
                )}
            </div>

            {/* Utility Bar */}
            <div className="flex flex-col lg:flex-row gap-6">
                <div className="relative flex-1 group">
                    <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" size={22} />
                    <input 
                        type="text" 
                        placeholder="Search projects..." 
                        className="w-full pl-14 pr-6 py-5 bg-white border border-slate-200 rounded-[28px] focus:ring-4 focus:ring-primary/5 focus:border-primary/20 outline-none transition-all font-bold text-slate-700 shadow-sm"
                    />
                </div>
                <div className="flex gap-4">
                    <button className="flex items-center justify-center gap-3 px-8 py-5 bg-white border border-slate-200 rounded-[28px] hover:bg-slate-50 transition-all font-black text-slate-600 text-xs uppercase tracking-widest shadow-sm">
                        <Filter size={18} />
                        Sort: Recent
                    </button>
                </div>
            </div>

            {/* Projects Grid */}
            {projects.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {projects.map((project) => (
                        <Link 
                            key={project._id} 
                            to={`/projects/${project._id}`}
                            className="group relative bg-white rounded-[40px] border border-slate-100 p-10 hover:shadow-2xl hover:shadow-primary/10 hover:-translate-y-2 transition-all duration-500 flex flex-col h-full overflow-hidden"
                        >
                            {/* Decorative accent */}
                            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-[100px] -translate-y-4 translate-x-4 group-hover:translate-y-0 group-hover:translate-x-0 transition-transform duration-500"></div>
                            
                            <div className="flex justify-between items-start mb-8 relative z-10">
                                <div className="w-16 h-16 bg-slate-50 text-slate-400 rounded-2xl flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all duration-500 shadow-inner group-hover:rotate-6 group-hover:scale-110">
                                    <Briefcase size={32} />
                                </div>
                                <div className="p-3 text-slate-300 group-hover:text-primary transition-colors">
                                    <MoreVertical size={24} />
                                </div>
                            </div>
                            
                            <div className="flex-1 relative z-10">
                                <h3 className="text-2xl font-black text-slate-900 mb-3 tracking-tight group-hover:text-primary transition-colors line-clamp-1">{project.title}</h3>
                                <p className="text-slate-500 font-medium text-sm mb-10 leading-relaxed line-clamp-2">
                                    {project.description || 'No detailed documentation found for this specific repository.'}
                                </p>
                            </div>

                            <div className="pt-8 border-t border-slate-50 flex items-center justify-between relative z-10">
                                <div className="flex -space-x-3">
                                    {project.members.slice(0, 4).map((member, i) => (
                                        <div 
                                            key={i} 
                                            title={member.name}
                                            className="w-10 h-10 rounded-xl bg-slate-100 border-4 border-white flex items-center justify-center text-[10px] font-black text-slate-500 shadow-sm"
                                        >
                                            {getInitials(member.name)}
                                        </div>
                                    ))}
                                    {project.members.length > 4 && (
                                        <div className="w-10 h-10 rounded-xl bg-primary-light text-white border-4 border-white flex items-center justify-center text-[10px] font-black shadow-sm">
                                            +{project.members.length - 4}
                                        </div>
                                    )}
                                </div>
                                <div className="flex items-center gap-2 px-5 py-2.5 bg-slate-50 text-primary rounded-2xl font-black text-[10px] uppercase tracking-widest group-hover:bg-primary group-hover:text-white transition-all">
                                    Open Project <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            ) : (
                <div className="bg-white rounded-[50px] border-4 border-dashed border-slate-100 py-32 flex flex-col items-center justify-center text-center px-8 animate-slide-up">
                    <div className="w-28 h-28 bg-slate-50 rounded-[40px] flex items-center justify-center mb-6 text-slate-200 group-hover:scale-110 transition-transform">
                        <LayoutGrid size={56} />
                    </div>
                    <h3 className="text-3xl font-black text-slate-900 mb-3 tracking-tight">Empty Workspace</h3>
                    <p className="text-slate-400 font-medium text-lg max-w-lg mb-12">
                        {isAdmin ? 'Your productivity terminal is clear. Start by creating your first mission-critical project repository.' : 'You have no assigned repositories at this time.'}
                    </p>
                    {isAdmin && (
                        <button 
                            onClick={() => setIsModalOpen(true)}
                            className="btn-primary-gradient px-12 py-5 text-base"
                        >
                            Initialize First Project
                        </button>
                    )}
                </div>
            )}

            {/* Create Project Modal - Advanced */}
            <Transition appear show={isModalOpen} as={Fragment}>
                <Dialog as="div" className="relative z-[100]" onClose={() => setIsModalOpen(false)}>
                    <Transition.Child
                        as={Fragment}
                        enter="ease-out duration-400"
                        enterFrom="opacity-0"
                        enterTo="opacity-100"
                        leave="ease-in duration-300"
                        leaveFrom="opacity-100"
                        leaveTo="opacity-0"
                    >
                        <div className="fixed inset-0 bg-slate-950/40 backdrop-blur-md" />
                    </Transition.Child>

                    <div className="fixed inset-0 overflow-y-auto">
                        <div className="flex min-h-full items-center justify-center p-6 text-center">
                            <Transition.Child
                                as={Fragment}
                                enter="ease-out duration-500"
                                enterFrom="opacity-0 scale-90 translate-y-10"
                                enterTo="opacity-100 scale-100 translate-y-0"
                                leave="ease-in duration-300"
                                leaveFrom="opacity-100 scale-100 translate-y-0"
                                leaveTo="opacity-0 scale-90 translate-y-10"
                            >
                                <Dialog.Panel className="w-full max-w-2xl transform overflow-hidden rounded-[48px] bg-white p-12 text-left align-middle shadow-[0_40px_80px_-20px_rgba(0,0,0,0.4)] transition-all border border-white/20">
                                    <div className="flex justify-between items-center mb-10">
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                                                <Sparkles size={24} />
                                            </div>
                                            <Dialog.Title as="h3" className="text-4xl font-black text-slate-900 tracking-tighter">
                                                New Repository
                                            </Dialog.Title>
                                        </div>
                                        <button onClick={() => setIsModalOpen(false)} className="p-3 hover:bg-slate-100 rounded-2xl transition-all">
                                            <X size={28} className="text-slate-400" />
                                        </button>
                                    </div>

                                    <form onSubmit={handleCreateProject} className="space-y-8">
                                        <div>
                                            <label className="block text-sm font-black text-slate-700 mb-3 ml-1 uppercase tracking-widest">Project Identification</label>
                                            <input 
                                                required
                                                type="text"
                                                value={formData.title}
                                                onChange={(e) => setFormData({...formData, title: e.target.value})}
                                                className="input-premium"
                                                placeholder="e.g. Apollo Mission Terminal"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-black text-slate-700 mb-3 ml-1 uppercase tracking-widest">Repository Scope</label>
                                            <textarea 
                                                rows="3"
                                                value={formData.description}
                                                onChange={(e) => setFormData({...formData, description: e.target.value})}
                                                className="input-premium resize-none"
                                                placeholder="Define the core objectives and vision for this workspace..."
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-black text-slate-700 mb-3 ml-1 uppercase tracking-widest">Operator Access Control</label>
                                            <div className="grid grid-cols-2 gap-4 max-h-[280px] overflow-y-auto p-4 bg-slate-50/50 rounded-[32px] border-2 border-slate-100 custom-scrollbar">
                                                {users.map((user) => (
                                                    <label key={user._id} className="flex items-center gap-4 p-4 bg-white hover:bg-primary hover:text-white rounded-2xl cursor-pointer transition-all border border-slate-100 hover:border-primary shadow-sm group">
                                                        <input 
                                                            type="checkbox"
                                                            checked={formData.members.includes(user._id)}
                                                            onChange={(e) => {
                                                                const members = e.target.checked 
                                                                    ? [...formData.members, user._id]
                                                                    : formData.members.filter(id => id !== user._id);
                                                                setFormData({...formData, members});
                                                            }}
                                                            className="w-5 h-5 rounded-md border-slate-300 text-primary focus:ring-primary group-hover:border-white transition-all"
                                                        />
                                                        <div className="flex flex-col">
                                                            <span className="text-xs font-black group-hover:text-white leading-none">{user.name}</span>
                                                            <span className="text-[10px] font-bold text-slate-400 group-hover:text-white/70 uppercase tracking-tighter mt-1">{user.role}</span>
                                                        </div>
                                                    </label>
                                                ))}
                                            </div>
                                        </div>

                                        <div className="flex gap-6 pt-6">
                                            <button 
                                                type="button"
                                                onClick={() => setIsModalOpen(false)}
                                                className="flex-1 btn-premium bg-slate-50 text-slate-600 border-2 border-slate-100 hover:bg-slate-100"
                                            >
                                                Abort
                                            </button>
                                            <button 
                                                type="submit"
                                                disabled={isCreating}
                                                className="flex-1 btn-primary-gradient py-5"
                                            >
                                                {isCreating ? <Loader2 className="animate-spin" size={24} /> : 'Initialize System'}
                                            </button>
                                        </div>
                                    </form>
                                </Dialog.Panel>
                            </Transition.Child>
                        </div>
                    </div>
                </Dialog>
            </Transition>
        </div>
    );
};

const ProjectsSkeleton = () => (
    <div className="space-y-10 animate-pulse">
        <div className="flex justify-between items-end">
            <div className="space-y-4">
                <div className="h-4 w-32 bg-slate-200 rounded-full"></div>
                <div className="h-14 w-80 bg-slate-200 rounded-2xl"></div>
            </div>
            <div className="h-16 w-48 bg-slate-200 rounded-2xl"></div>
        </div>
        <div className="h-16 w-full bg-slate-200 rounded-[28px]"></div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {[1, 2, 3, 4, 5, 6].map(i => <div key={i} className="h-80 bg-slate-200 rounded-[40px]"></div>)}
        </div>
    </div>
);

export default Projects;
