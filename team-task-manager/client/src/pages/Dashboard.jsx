import React, { useState, useEffect } from 'react';
import { 
    ClipboardList, 
    CheckCircle2, 
    Clock, 
    AlertTriangle, 
    Folder, 
    Users, 
    ArrowRight,
    TrendingUp,
    Zap,
    Rocket,
    Activity,
    Target,
    Clipboard,
    ChevronRight,
    Search
} from 'lucide-react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import Skeleton from '../components/Skeleton';
import toast from 'react-hot-toast';
import { Link, useNavigate } from 'react-router-dom';

const Dashboard = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const { user } = useAuth();
    const navigate = useNavigate();

    const fetchDashboardData = async () => {
        try {
            const res = await api.get('/tasks/dashboard');
            setData(res.data);
        } catch (error) {
            console.error('Error fetching dashboard data:', error);
            toast.error('Failed to load dashboard statistics.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const handleStatusUpdate = async (taskId, newStatus) => {
        try {
            await api.put(`/tasks/${taskId}`, { status: newStatus });
            toast.success('Task status updated.');
            fetchDashboardData();
        } catch (error) {
            toast.error('Failed to update status.');
        }
    };

    if (loading) return <DashboardSkeleton />;

    if (!data || data.total === 0) {
        return (
            <div className="min-h-[70vh] flex flex-col items-center justify-center text-center p-8 animate-slide-up">
                <div className="w-64 h-64 bg-slate-50 rounded-[64px] flex items-center justify-center mb-10 text-slate-200">
                    <Rocket size={120} />
                </div>
                <h2 className="text-4xl font-black text-slate-900 tracking-tighter mb-4">
                    {data?.role === 'admin' ? 'Empty Command Center' : 'Clean Slate'}
                </h2>
                <p className="text-slate-400 font-bold text-lg max-w-md mb-10">
                    {data?.role === 'admin' 
                        ? "No tasks yet. Create a project and start assigning tasks to your team."
                        : "No tasks assigned to you yet. Check back soon for new mission updates."
                    }
                </p>
                {data?.role === 'admin' && (
                    <Link to="/projects" className="btn-primary-gradient px-10 py-5">
                        Initialize Project
                    </Link>
                )}
            </div>
        );
    }

    const completionRate = data.total > 0 ? Math.round((data.completed / data.total) * 100) : 0;

    return (
        <div className="space-y-12 animate-slide-up pb-20">
            {/* Header Section */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-10">
                <div className="space-y-2">
                    <h1 className="text-xl font-black text-slate-400 uppercase tracking-[0.4em] mb-4">Dashboard</h1>
                    <h2 className="text-5xl font-black text-slate-900 tracking-tighter leading-none">
                        {data.role === 'admin' 
                            ? <>Welcome back, <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-600">{user?.name}</span>. Here's your team overview.</>
                            : <>Welcome, <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-emerald-600">{user?.name}</span>. Here are your tasks for today.</>
                        }
                    </h2>
                </div>
                <div className="text-right">
                    <p className="text-slate-400 font-black uppercase tracking-widest text-xs">
                        {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
                    </p>
                </div>
            </div>

            {data.role === 'admin' ? (
                <AdminDashboard data={data} completionRate={completionRate} navigate={navigate} />
            ) : (
                <MemberDashboard data={data} completionRate={completionRate} handleStatusUpdate={handleStatusUpdate} navigate={navigate} />
            )}

            {/* Role Capability Matrix - Requested from Image */}
            <div className="pt-20 border-t border-slate-100">
                <div className="mb-12 text-center lg:text-left">
                    <h3 className="text-3xl font-black text-slate-900 tracking-tighter">Platform Permissions</h3>
                    <p className="text-slate-400 font-bold mt-2">Detailed breakdown of your current access level and capabilities.</p>
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                    {/* Admin Capabilities */}
                    <div className={`p-10 rounded-[56px] border ${data.role === 'admin' ? 'bg-slate-900 text-white border-slate-800 shadow-2xl shadow-slate-900/20' : 'bg-white border-slate-100 opacity-60'}`}>
                        <div className="flex items-center justify-between mb-10">
                            <div className="flex items-center gap-4">
                                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${data.role === 'admin' ? 'bg-primary text-white' : 'bg-slate-100 text-slate-400'}`}>
                                    <Shield size={24} />
                                </div>
                                <div>
                                    <h4 className="text-xl font-black tracking-tight">Admin Dashboard</h4>
                                    <p className={`text-[10px] font-black uppercase tracking-widest ${data.role === 'admin' ? 'text-primary' : 'text-slate-400'}`}>Full Access View</p>
                                </div>
                            </div>
                            {data.role === 'admin' && <span className="px-4 py-1.5 bg-primary/20 text-primary rounded-xl text-[10px] font-black uppercase tracking-widest">Active</span>}
                        </div>

                        <div className="space-y-8">
                            <CapabilitySection title="Stat Cards Shown" items={[
                                "Total tasks (all projects, all members)",
                                "Completed tasks count",
                                "Pending tasks count",
                                "Overdue tasks count"
                            ]} dark={data.role === 'admin'} />
                            
                            <CapabilitySection title="Progress Ring" items={[
                                "Overall team completion %"
                            ]} dark={data.role === 'admin'} />

                            <CapabilitySection title="Recent Tasks List" items={[
                                "Last 5 tasks across ALL projects",
                                "Shows assigned member name",
                                "Shows due date + status badge"
                            ]} dark={data.role === 'admin'} />

                            <CapabilitySection title="Admin-Only Actions" items={[
                                "Quick create project button",
                                "Edit / delete any task inline",
                                "See all team members' tasks"
                            ]} dark={data.role === 'admin'} color="text-primary" />
                        </div>
                    </div>

                    {/* Member Capabilities */}
                    <div className={`p-10 rounded-[56px] border ${data.role === 'member' ? 'bg-slate-900 text-white border-slate-800 shadow-2xl shadow-slate-900/20' : 'bg-white border-slate-100 opacity-60'}`}>
                        <div className="flex items-center justify-between mb-10">
                            <div className="flex items-center gap-4">
                                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${data.role === 'member' ? 'bg-primary text-white' : 'bg-slate-100 text-slate-400'}`}>
                                    <Users size={24} />
                                </div>
                                <div>
                                    <h4 className="text-xl font-black tracking-tight">Member Dashboard</h4>
                                    <p className={`text-[10px] font-black uppercase tracking-widest ${data.role === 'member' ? 'text-primary' : 'text-slate-400'}`}>Personal Task View</p>
                                </div>
                            </div>
                            {data.role === 'member' && <span className="px-4 py-1.5 bg-primary/20 text-primary rounded-xl text-[10px] font-black uppercase tracking-widest">Active</span>}
                        </div>

                        <div className="space-y-8">
                            <CapabilitySection title="Stat Cards Shown" items={[
                                "My tasks only (assigned to me)",
                                "My completed tasks count",
                                "My pending tasks count",
                                "My overdue tasks count"
                            ]} dark={data.role === 'member'} />
                            
                            <CapabilitySection title="Progress Ring" items={[
                                "My personal completion %"
                            ]} dark={data.role === 'member'} />

                            <CapabilitySection title="Recent Tasks List" items={[
                                "Last 5 tasks assigned to ME only",
                                "Shows priority + status badge",
                                "Shows due date"
                            ]} dark={data.role === 'member'} />

                            <CapabilitySection title="Member-Only Actions" items={[
                                "Update task status only",
                                "View task details (read-only)",
                                "Cannot edit/delete tasks"
                            ]} dark={data.role === 'member'} color="text-primary" />
                        </div>
                    </div>
                </div>

                {/* Comparison Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-10">
                    <div className="bg-rose-50/50 border border-rose-100 p-8 rounded-[40px]">
                        <h5 className="text-rose-600 font-black text-sm uppercase tracking-widest mb-6 flex items-center gap-2">
                            <X size={16} /> Admin can — member cannot
                        </h5>
                        <ul className="space-y-3">
                            {["See tasks of ALL team members", "Create / delete projects", "Assign tasks to any member", "Edit or delete any task", "Add / remove project members"].map((item, i) => (
                                <li key={i} className="flex items-center gap-3 text-slate-600 font-bold text-xs">
                                    <div className="w-1.5 h-1.5 rounded-full bg-rose-400"></div>
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="bg-emerald-50/50 border border-emerald-100 p-8 rounded-[40px]">
                        <h5 className="text-emerald-600 font-black text-sm uppercase tracking-widest mb-6 flex items-center gap-2">
                            <CheckCircle2 size={16} /> Both admin and member can
                        </h5>
                        <ul className="space-y-3">
                            {["View dashboard with stats + ring", "See recent tasks list", "Use the AI chatbot assistant", "Update task status (Todo → Done)", "View their assigned projects"].map((item, i) => (
                                <li key={i} className="flex items-center gap-3 text-slate-600 font-bold text-xs">
                                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-400"></div>
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

const CapabilitySection = ({ title, items, dark, color = "" }) => (
    <div>
        <h5 className={`text-[10px] font-black uppercase tracking-[0.2em] mb-4 ${dark ? 'text-white/40' : 'text-slate-400'}`}>{title}</h5>
        <ul className="space-y-3">
            {items.map((item, i) => (
                <li key={i} className={`flex items-start gap-3 text-sm font-bold ${dark ? 'text-white/80' : 'text-slate-600'}`}>
                    <div className={`mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0 ${color ? 'bg-primary' : (dark ? 'bg-white/20' : 'bg-slate-200')}`}></div>
                    <span className={color}>{item}</span>
                </li>
            ))}
        </ul>
    </div>
);

const AdminDashboard = ({ data, completionRate, navigate }) => {
    const cards = [
        { label: 'Total Tasks', value: data.total, icon: ClipboardList, color: 'blue' },
        { label: 'Completed', value: data.completed, icon: CheckCircle2, color: 'emerald' },
        { label: 'Pending', value: data.pending, icon: Clock, color: 'amber' },
        { label: 'Overdue', value: data.overdue, icon: AlertTriangle, color: 'rose' },
        { label: 'Total Projects', value: data.totalProjects, icon: Folder, color: 'purple' },
        { label: 'Team Members', value: data.totalMembers, icon: Users, color: 'teal' },
    ];

    return (
        <>
            {/* Stat Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {cards.map((card, idx) => (
                    <StatCard key={idx} {...card} />
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                {/* Progress Ring */}
                <div className="lg:col-span-7 bg-white p-12 rounded-[56px] border border-slate-100 shadow-sm flex flex-col items-center justify-center relative overflow-hidden group">
                    <div className="w-full text-left mb-12">
                        <h3 className="text-2xl font-black text-slate-900 tracking-tight">Team Progress</h3>
                        <p className="text-slate-400 font-bold mt-1">Global completion rate</p>
                    </div>
                    
                    <ProgressRing percentage={completionRate} label="completed" />

                    <div className="w-full grid grid-cols-3 gap-6 mt-16">
                        <div className="flex flex-col items-center p-5 bg-slate-50 rounded-3xl">
                            <span className="text-[10px] font-black text-blue-500 uppercase tracking-widest mb-1">Todo</span>
                            <span className="text-lg font-black text-slate-700">{data.total - data.completed - data.pending > 0 ? data.total - data.completed - data.pending : 0}</span>
                        </div>
                        <div className="flex flex-col items-center p-5 bg-slate-50 rounded-3xl">
                            <span className="text-[10px] font-black text-amber-500 uppercase tracking-widest mb-1">In Progress</span>
                            <span className="text-lg font-black text-slate-700">{data.pending}</span>
                        </div>
                        <div className="flex flex-col items-center p-5 bg-slate-50 rounded-3xl">
                            <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest mb-1">Completed</span>
                            <span className="text-lg font-black text-slate-700">{data.completed}</span>
                        </div>
                    </div>
                </div>

                {/* Team Activity */}
                <div className="lg:col-span-5 bg-white rounded-[56px] border border-slate-100 shadow-sm flex flex-col overflow-hidden">
                    <div className="p-10 border-b border-slate-50">
                        <h3 className="text-2xl font-black text-slate-900 tracking-tight">Team Activity</h3>
                    </div>
                    <div className="flex-1 overflow-y-auto custom-scrollbar p-6 space-y-4">
                        {data.recentTasks.map((task) => (
                            <div 
                                key={task._id} 
                                onClick={() => navigate(`/projects/${task.projectId?._id}`)}
                                className="group p-6 bg-slate-50/50 hover:bg-white hover:shadow-xl hover:shadow-slate-200/50 border border-transparent hover:border-slate-100 rounded-[32px] transition-all duration-300 cursor-pointer"
                            >
                                <div className="flex justify-between items-start mb-4">
                                    <h4 className="font-black text-slate-800 tracking-tight group-hover:text-primary transition-colors">{task.title}</h4>
                                    <StatusBadge status={task.status} />
                                </div>
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-xl bg-primary text-white flex items-center justify-center text-[10px] font-black shadow-lg shadow-primary/20">
                                            {task.assignedTo?.name.split(' ').map(n => n[0]).join('')}
                                        </div>
                                        <span className="text-xs font-black text-slate-500">{task.assignedTo?.name}</span>
                                    </div>
                                    <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">
                                        {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : 'No Due Date'}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
};

const MemberDashboard = ({ data, completionRate, handleStatusUpdate, navigate }) => {
    const cards = [
        { label: 'My Tasks', value: data.total, icon: Clipboard, color: 'blue' },
        { label: 'Completed', value: data.completed, icon: CheckCircle2, color: 'emerald' },
        { label: 'Pending', value: data.pending, icon: Clock, color: 'amber' },
        { label: 'Overdue', value: data.overdue, icon: AlertTriangle, color: 'rose' },
    ];

    return (
        <>
            {/* Stat Cards Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                {cards.map((card, idx) => (
                    <StatCard key={idx} {...card} />
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                {/* Personal Progress */}
                <div className="lg:col-span-7 bg-white p-12 rounded-[56px] border border-slate-100 shadow-sm flex flex-col items-center justify-center relative overflow-hidden group">
                    <div className="w-full text-left mb-12">
                        <h3 className="text-2xl font-black text-slate-900 tracking-tight">Personal Progress</h3>
                        <p className="text-slate-400 font-bold mt-1">My task completion metrics</p>
                    </div>
                    
                    <ProgressRing percentage={completionRate} label="my progress" />
                </div>

                {/* My Recent Tasks */}
                <div className="lg:col-span-5 bg-white rounded-[56px] border border-slate-100 shadow-sm flex flex-col overflow-hidden">
                    <div className="p-10 border-b border-slate-50">
                        <h3 className="text-2xl font-black text-slate-900 tracking-tight">My Recent Tasks</h3>
                    </div>
                    <div className="flex-1 overflow-y-auto custom-scrollbar p-6 space-y-4">
                        {data.recentTasks.map((task) => (
                            <div 
                                key={task._id} 
                                onClick={() => navigate(`/projects/${task.projectId?._id}`)}
                                className="p-6 bg-slate-50/50 hover:bg-white hover:shadow-xl hover:shadow-slate-200/50 border border-transparent hover:border-slate-100 rounded-[32px] transition-all cursor-pointer group"
                            >
                                <div className="flex justify-between items-start mb-2">
                                    <h4 className="font-black text-slate-800 tracking-tight group-hover:text-primary transition-colors">{task.title}</h4>
                                    <PriorityBadge priority={task.priority} />
                                </div>
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-6">{task.projectId?.title}</p>
                                
                                <div className="flex items-center justify-between">
                                    <StatusDropdown 
                                        status={task.status} 
                                        onUpdate={(newStatus) => handleStatusUpdate(task._id, newStatus)} 
                                    />
                                    <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">
                                        {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : 'No ETA'}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
};

const StatCard = ({ label, value, icon: Icon, color }) => {
    const colors = {
        blue: 'bg-blue-50 text-blue-600',
        emerald: 'bg-emerald-50 text-emerald-600',
        amber: 'bg-amber-50 text-amber-600',
        rose: 'bg-rose-50 text-rose-600',
        purple: 'bg-purple-50 text-purple-600',
        teal: 'bg-teal-50 text-teal-600',
    };

    return (
        <div className="bg-white p-10 rounded-[48px] border border-slate-50 shadow-sm hover:shadow-xl hover:shadow-slate-200/50 hover:scale-[1.02] transition-all duration-500 group">
            <div className={`w-16 h-16 ${colors[color]} rounded-3xl flex items-center justify-center mb-8 shadow-inner group-hover:rotate-6 transition-transform`}>
                <Icon size={32} />
            </div>
            <h3 className="text-5xl font-black text-slate-900 tracking-tighter mb-2">
                <CountUp end={value} />
            </h3>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">{label}</p>
        </div>
    );
};

const ProgressRing = ({ percentage, label }) => {
    const [offset, setOffset] = useState(785.4);
    
    useEffect(() => {
        const progress = 785.4 - (785.4 * percentage) / 100;
        const timer = setTimeout(() => setOffset(progress), 100);
        return () => clearTimeout(timer);
    }, [percentage]);

    return (
        <div className="relative w-72 h-72">
            <svg className="w-full h-full transform -rotate-90">
                <circle cx="144" cy="144" r="125" stroke="currentColor" strokeWidth="20" fill="transparent" className="text-slate-50" />
                <circle
                    cx="144"
                    cy="144"
                    r="125"
                    stroke="currentColor"
                    strokeWidth="20"
                    fill="transparent"
                    strokeDasharray={785.4}
                    strokeDashoffset={offset}
                    className="text-primary transition-all duration-1000 ease-[cubic-bezier(0.34,1.56,0.64,1)] drop-shadow-[0_0_10px_rgba(31,78,121,0.2)]"
                    strokeLinecap="round"
                />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-7xl font-black text-slate-900 tracking-tighter leading-none">{percentage}%</span>
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em] mt-3">{label}</span>
            </div>
        </div>
    );
};

const CountUp = ({ end }) => {
    const [count, setCount] = useState(0);
    useEffect(() => {
        let start = 0;
        const duration = 1000;
        const increment = Math.ceil(end / (duration / 16)) || 1;
        const timer = setInterval(() => {
            start += increment;
            if (start >= end) {
                setCount(end);
                clearInterval(timer);
            } else {
                setCount(start);
            }
        }, 16);
        return () => clearInterval(timer);
    }, [end]);
    return <>{count}</>;
};

const StatusBadge = ({ status }) => {
    const colors = {
        'Todo': 'bg-blue-50 text-blue-600',
        'In Progress': 'bg-amber-50 text-amber-600',
        'Completed': 'bg-emerald-50 text-emerald-600'
    };
    return (
        <span className={`px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest ${colors[status]}`}>
            {status}
        </span>
    );
};

const PriorityBadge = ({ priority }) => {
    const colors = {
        'High': 'text-rose-500',
        'Medium': 'text-amber-500',
        'Low': 'text-blue-500'
    };
    return (
        <div className={`flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest ${colors[priority]}`}>
            <span className="w-1.5 h-1.5 rounded-full bg-current"></span>
            {priority}
        </div>
    );
};

const StatusDropdown = ({ status, onUpdate }) => {
    return (
        <select 
            value={status}
            onChange={(e) => onUpdate(e.target.value)}
            className="bg-white border border-slate-200 rounded-xl px-3 py-1.5 text-[10px] font-black uppercase tracking-widest outline-none focus:border-primary transition-all cursor-pointer shadow-sm"
        >
            <option value="Todo">Todo</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
        </select>
    );
};

const DashboardSkeleton = () => (
    <div className="space-y-12 animate-pulse">
        <div className="flex flex-col gap-6">
            <div className="h-6 w-32 bg-slate-200 rounded-full"></div>
            <div className="h-16 w-3/4 bg-slate-200 rounded-3xl"></div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map(i => <div key={i} className="h-56 bg-slate-200 rounded-[48px]"></div>)}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-7 h-[600px] bg-slate-200 rounded-[56px]"></div>
            <div className="lg:col-span-5 h-[600px] bg-slate-200 rounded-[56px]"></div>
        </div>
    </div>
);

export default Dashboard;
