import React, { useState, useEffect, Fragment } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
    Plus, 
    MoreVertical, 
    Clock, 
    User as UserIcon, 
    ChevronLeft, 
    Layout, 
    Calendar,
    AlertCircle,
    CheckCircle2,
    Loader2,
    Filter,
    ArrowRight,
    Settings,
    Edit3,
    Trash2,
    Layers,
    Activity,
    Cpu
} from 'lucide-react';
import { Dialog, Transition, Menu } from '@headlessui/react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import ConfirmModal from '../components/ConfirmModal';

const ProjectDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { isAdmin, user: currentUser } = useAuth();
    
    const [project, setProject] = useState(null);
    const [tasks, setTasks] = useState([]);
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [isCreating, setIsCreating] = useState(false);

    const [taskFormData, setTaskFormData] = useState({
        title: '',
        description: '',
        assignedTo: '',
        priority: 'Medium',
        dueDate: '',
        status: 'Todo'
    });

    useEffect(() => {
        fetchProjectData();
        if (isAdmin) fetchUsers();
    }, [id, isAdmin]);

    const fetchProjectData = async () => {
        try {
            const res = await api.get(`/projects/${id}`);
            setProject(res.data.project);
            setTasks(res.data.tasks);
        } catch (error) {
            toast.error('Repository access denied.');
            navigate('/projects');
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

    const handleCreateTask = async (e) => {
        e.preventDefault();
        setIsCreating(true);
        try {
            await api.post('/tasks', { ...taskFormData, projectId: id });
            toast.success('Task successfully deployed.');
            setIsTaskModalOpen(false);
            setTaskFormData({ title: '', description: '', assignedTo: '', priority: 'Medium', dueDate: '', status: 'Todo' });
            fetchProjectData();
        } catch (error) {
            toast.error(error.response?.data?.message || 'Task deployment failed.');
        } finally {
            setIsCreating(false);
        }
    };

    const handleUpdateStatus = async (taskId, newStatus) => {
        try {
            await api.put(`/tasks/${taskId}`, { status: newStatus });
            toast.success('Status synchronized.');
            fetchProjectData();
        } catch (error) {
            toast.error('Status synchronization failed.');
        }
    };

    const handleDeleteTask = async (taskId) => {
        try {
            await api.delete(`/tasks/${taskId}`);
            toast.success('Task terminated.');
            fetchProjectData();
        } catch (error) {
            toast.error('Termination sequence failed.');
        }
    };

    const columns = [
        { id: 'Todo', title: 'To Do', icon: Layers, color: 'text-blue-500', bg: 'bg-blue-50' },
        { id: 'In Progress', title: 'In Progress', icon: Activity, color: 'text-amber-500', bg: 'bg-amber-50' },
        { id: 'Completed', title: 'Completed', icon: CheckCircle2, color: 'text-emerald-500', bg: 'bg-emerald-50' }
    ];

    if (loading) return <div className="p-20 text-center font-black animate-pulse uppercase tracking-widest text-slate-300">Synchronizing Datastream...</div>;

    return (
        <div className="space-y-12 animate-slide-up pb-20">
            {/* Ultra Header */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10">
                <div className="space-y-4">
                    <button 
                        onClick={() => navigate('/projects')}
                        className="flex items-center gap-2 text-slate-400 font-black uppercase tracking-widest text-[10px] hover:text-primary transition-colors mb-6 group"
                    >
                        <ChevronLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Back to Projects
                    </button>
                    <div className="flex items-center gap-4">
                        <div className="w-16 h-16 bg-primary rounded-[24px] flex items-center justify-center text-white shadow-xl shadow-primary/20">
                            <Cpu size={32} />
                        </div>
                        <div>
                            <h1 className="text-5xl font-black text-slate-900 tracking-tighter leading-none">{project?.title}</h1>
                            <p className="text-slate-500 font-bold text-lg mt-2 tracking-tight">{project?.description}</p>
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <div className="flex -space-x-3 mr-4">
                        {project?.members.map((member, i) => (
                            <div key={i} title={member.name} className="w-12 h-12 rounded-2xl bg-white border-4 border-slate-50 flex items-center justify-center text-xs font-black text-slate-600 shadow-sm hover:z-10 hover:scale-110 transition-all cursor-default">
                                {member.name.split(' ').map(n => n[0]).join('')}
                            </div>
                        ))}
                    </div>
                    {isAdmin && (
                        <button 
                            onClick={() => setIsTaskModalOpen(true)}
                            className="btn-primary-gradient px-8 py-5"
                        >
                            <Plus size={22} /> Add Task
                        </button>
                    )}
                </div>
            </div>

            {/* Kanban Operations Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 h-full min-h-[700px]">
                {columns.map((column) => (
                    <div key={column.id} className="flex flex-col bg-slate-50/50 rounded-[48px] p-8 border border-slate-100 shadow-inner group/col">
                        <div className="flex items-center justify-between mb-8 px-4">
                            <div className="flex items-center gap-3">
                                <div className={`p-3 ${column.bg} ${column.color} rounded-2xl shadow-sm group-hover/col:scale-110 transition-transform`}>
                                    <column.icon size={22} />
                                </div>
                                <h3 className="font-black text-slate-800 uppercase tracking-[0.2em] text-xs">{column.title}</h3>
                            </div>
                            <span className="px-4 py-2 bg-white rounded-xl text-[10px] font-black text-slate-400 shadow-sm">
                                {tasks.filter(t => t.status === column.id).length}
                            </span>
                        </div>

                        <div className="space-y-6 flex-1">
                            {tasks.filter(t => t.status === column.id).map((task) => (
                                <div 
                                    key={task._id} 
                                    className="bg-white p-8 rounded-[40px] border border-slate-50 shadow-[0_10px_30px_rgba(0,0,0,0.02)] hover:shadow-[0_30px_60px_rgba(0,0,0,0.08)] hover:-translate-y-2 transition-all duration-500 group relative overflow-hidden"
                                >
                                    {/* Priority Accent */}
                                    <div className={`absolute top-0 left-0 right-0 h-2 ${
                                        task.priority === 'High' ? 'bg-rose-500' : task.priority === 'Medium' ? 'bg-amber-500' : 'bg-blue-500'
                                    }`}></div>

                                    <div className="flex justify-between items-start mb-6">
                                        <div className={`px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest ${
                                            task.priority === 'High' ? 'bg-rose-50 text-rose-600' : task.priority === 'Medium' ? 'bg-amber-50 text-amber-600' : 'bg-blue-50 text-blue-600'
                                        }`}>
                                            {task.priority} Priority
                                        </div>
                                        <TaskActions 
                                            isAdmin={isAdmin} 
                                            task={task} 
                                            onStatusChange={handleUpdateStatus}
                                            onDelete={() => handleDeleteTask(task._id)}
                                        />
                                    </div>

                                    <h4 className="text-xl font-black text-slate-900 mb-3 tracking-tight group-hover:text-primary transition-colors">{task.title}</h4>
                                    <p className="text-slate-400 font-bold text-sm line-clamp-2 mb-8 leading-relaxed">{task.description}</p>

                                    <div className="pt-6 border-t border-slate-50 flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 border border-slate-100 group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-all">
                                                <UserIcon size={18} />
                                            </div>
                                            <span className="text-xs font-black text-slate-500 uppercase tracking-tighter">{task.assignedTo?.name.split(' ')[0]}</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-slate-300 font-black text-[10px] uppercase tracking-widest">
                                            <Clock size={14} />
                                            {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : 'No ETA'}
                                        </div>
                                    </div>
                                </div>
                            ))}
                            
                            {tasks.filter(t => t.status === column.id).length === 0 && (
                                <div className="h-40 border-4 border-dashed border-slate-100 rounded-[40px] flex flex-col items-center justify-center text-slate-200">
                                    <AlertCircle size={32} className="mb-2" />
                                    <span className="text-[10px] font-black uppercase tracking-widest">Queue Empty</span>
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>

            {/* Task Modal - Advanced System-Style */}
            <Transition appear show={isTaskModalOpen} as={Fragment}>
                <Dialog as="div" className="relative z-[100]" onClose={() => setIsTaskModalOpen(false)}>
                    <Transition.Child
                        as={Fragment}
                        enter="ease-out duration-300"
                        enterFrom="opacity-0"
                        enterTo="opacity-100"
                        leave="ease-in duration-200"
                        leaveFrom="opacity-100"
                        leaveTo="opacity-0"
                    >
                        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-xl" />
                    </Transition.Child>

                    <div className="fixed inset-0 overflow-y-auto">
                        <div className="flex min-h-full items-center justify-center p-6">
                            <Transition.Child
                                as={Fragment}
                                enter="ease-out duration-500"
                                enterFrom="opacity-0 scale-90 translate-y-10"
                                enterTo="opacity-100 scale-100 translate-y-0"
                                leave="ease-in duration-300"
                                leaveFrom="opacity-100 scale-100 translate-y-0"
                                leaveTo="opacity-0 scale-90 translate-y-10"
                            >
                                <Dialog.Panel className="w-full max-w-xl transform overflow-hidden rounded-[48px] bg-white p-12 text-left align-middle shadow-[0_40px_100px_-20px_rgba(0,0,0,0.4)] transition-all border border-white/20">
                                    <div className="flex justify-between items-center mb-10">
                                        <h3 className="text-4xl font-black text-slate-900 tracking-tighter">New Task</h3>
                                        <button onClick={() => setIsTaskModalOpen(false)} className="p-3 bg-slate-50 hover:bg-slate-100 rounded-2xl transition-all">
                                            <ChevronLeft size={24} className="text-slate-400 rotate-180" />
                                        </button>
                                    </div>

                                    <form onSubmit={handleCreateTask} className="space-y-8">
                                        <div>
                                            <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-3 ml-2">Task Title</label>
                                            <input 
                                                required
                                                type="text"
                                                value={taskFormData.title}
                                                onChange={(e) => setTaskFormData({...taskFormData, title: e.target.value})}
                                                className="input-premium"
                                                placeholder="What needs to be done?"
                                            />
                                        </div>

                                        <div className="grid grid-cols-2 gap-8">
                                            <div>
                                                <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-3 ml-2">Assigned To</label>
                                                <select 
                                                    required
                                                    value={taskFormData.assignedTo}
                                                    onChange={(e) => setTaskFormData({...taskFormData, assignedTo: e.target.value})}
                                                    className="input-premium font-black appearance-none"
                                                >
                                                    <option value="">Select Member</option>
                                                    {users.map(u => <option key={u._id} value={u._id}>{u.name}</option>)}
                                                </select>
                                            </div>
                                            <div>
                                                <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-3 ml-2">Priority</label>
                                                <select 
                                                    value={taskFormData.priority}
                                                    onChange={(e) => setTaskFormData({...taskFormData, priority: e.target.value})}
                                                    className="input-premium font-black appearance-none"
                                                >
                                                    <option value="Low">Low</option>
                                                    <option value="Medium">Medium</option>
                                                    <option value="High">High</option>
                                                </select>
                                            </div>
                                        </div>

                                        <div>
                                            <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-3 ml-2">Task Description</label>
                                            <textarea 
                                                rows="3"
                                                value={taskFormData.description}
                                                onChange={(e) => setTaskFormData({...taskFormData, description: e.target.value})}
                                                className="input-premium resize-none"
                                                placeholder="Add more details..."
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-3 ml-2">Due Date</label>
                                            <input 
                                                type="date"
                                                value={taskFormData.dueDate}
                                                onChange={(e) => setTaskFormData({...taskFormData, dueDate: e.target.value})}
                                                className="input-premium font-black"
                                            />
                                        </div>

                                        <div className="flex gap-6 pt-6">
                                            <button 
                                                type="button" 
                                                onClick={() => setIsTaskModalOpen(false)}
                                                className="flex-1 btn-premium bg-slate-50 text-slate-500 hover:bg-slate-100"
                                            >
                                                Cancel
                                            </button>
                                            <button 
                                                type="submit" 
                                                disabled={isCreating}
                                                className="flex-1 btn-primary-gradient"
                                            >
                                                {isCreating ? <Loader2 className="animate-spin" size={24} /> : 'Create Task'}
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

const TaskActions = ({ isAdmin, task, onStatusChange, onDelete }) => (
    <Menu as="div" className="relative">
        <Menu.Button className="p-2 text-slate-300 hover:text-primary transition-colors">
            <MoreVertical size={20} />
        </Menu.Button>
        <Transition
            as={Fragment}
            enter="transition ease-out duration-200"
            enterFrom="transform opacity-0 scale-95"
            enterTo="transform opacity-100 scale-100"
            leave="transition ease-in duration-75"
            leaveFrom="transform opacity-100 scale-100"
            leaveTo="transform opacity-0 scale-95"
        >
            <Menu.Items className="absolute right-0 mt-2 w-56 origin-top-right divide-y divide-slate-100 rounded-3xl bg-white shadow-[0_20px_50px_rgba(0,0,0,0.15)] ring-1 ring-black ring-opacity-5 focus:outline-none z-50 overflow-hidden border border-slate-50">
                <div className="px-2 py-2">
                    <p className="px-4 py-3 text-[10px] font-black text-slate-400 uppercase tracking-widest">Update Status</p>
                    {['Todo', 'In Progress', 'Completed'].map((status) => (
                        <Menu.Item key={status}>
                            {({ active }) => (
                                <button
                                    onClick={() => onStatusChange(task._id, status)}
                                    className={`${
                                        active ? 'bg-primary text-white' : 'text-slate-700'
                                    } group flex w-full items-center rounded-2xl px-4 py-3.5 text-xs font-black uppercase tracking-tight transition-all`}
                                >
                                    {status}
                                </button>
                            )}
                        </Menu.Item>
                    ))}
                </div>
                {isAdmin && (
                    <div className="px-2 py-2">
                        <Menu.Item>
                            {({ active }) => (
                                <button
                                    onClick={onDelete}
                                    className={`${
                                        active ? 'bg-rose-500 text-white shadow-lg shadow-rose-500/20' : 'text-rose-600'
                                    } group flex w-full items-center rounded-2xl px-4 py-3.5 text-xs font-black uppercase tracking-tight transition-all`}
                                >
                                    <Trash2 size={16} className="mr-3" /> Delete Task
                                </button>
                            )}
                        </Menu.Item>
                    </div>
                )}
            </Menu.Items>
        </Transition>
    </Menu>
);

export default ProjectDetail;
