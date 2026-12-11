import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import Card from '../components/common/Card';
import {
    MessageSquare,
    Plus,
    Search,
    Filter,
    Clock,
    CheckCircle2,
    AlertCircle,
    XCircle,
    Send,
    X,
    MessageCircle,
    User,
    Shield,
    ChevronDown,
    Paperclip
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';

const Grievances = () => {
    const { user } = useAuth();
    const [grievances, setGrievances] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [formData, setFormData] = useState({
        title: '',
        category: 'Academics',
        description: ''
    });
    const [status, setStatus] = useState({ type: '', message: '' });
    const [activeFilter, setActiveFilter] = useState('All');

    const API_URL = 'http://localhost:5000/api/v1/grievances';

    useEffect(() => {
        fetchGrievances();
    }, []);

    const fetchGrievances = async () => {
        try {
            const res = await axios.get(API_URL);
            setGrievances(res.data.data);
            setLoading(false);
        } catch (err) {
            console.error('Error fetching grievances', err);
            setLoading(false);
        }
    };

    const handleCreate = async (e) => {
        e.preventDefault();
        try {
            await axios.post(API_URL, formData);
            setStatus({ type: 'success', message: 'Grievance submitted successfully!' });
            setIsModalOpen(false);
            setFormData({ title: '', category: 'Academics', description: '' });
            fetchGrievances();
            setTimeout(() => setStatus({ type: '', message: '' }), 3000);
        } catch (err) {
            setStatus({ type: 'error', message: err.response?.data?.error || 'Failed to submit' });
        }
    };

    const updateStatus = async (id, newStatus, remarks = '') => {
        try {
            await axios.put(`${API_URL}/${id}/status`, { status: newStatus, remarks });
            fetchGrievances();
            setStatus({ type: 'success', message: `Grievance marked as ${newStatus}` });
            setTimeout(() => setStatus({ type: '', message: '' }), 3000);
        } catch (err) {
            setStatus({ type: 'error', message: 'Failed to update' });
        }
    };

    const categories = ['Academics', 'Infrastructure', 'Faculty', 'Hostel', 'Campus Facilities', 'Others'];
    const statusOptions = ['Submitted', 'Under Review', 'In Progress', 'Resolved', 'Rejected'];

    const getStatusStyle = (status) => {
        switch (status) {
            case 'Resolved': return 'bg-emerald-50 text-emerald-600 ring-emerald-100';
            case 'Rejected': return 'bg-rose-50 text-rose-600 ring-rose-100';
            case 'In Progress': return 'bg-blue-50 text-blue-600 ring-blue-100';
            case 'Under Review': return 'bg-amber-50 text-amber-600 ring-amber-100';
            default: return 'bg-slate-50 text-slate-500 ring-slate-100';
        }
    };

    const filteredGrievances = grievances.filter(g =>
        activeFilter === 'All' || g.status === activeFilter
    );

    return (
        <div className="space-y-10 animate-in fade-in duration-700">
            {/* Header */}
            <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-black text-slate-800 tracking-tight leading-tight">
                        Grievance <span className="text-primary-600">Management</span>
                    </h1>
                    <p className="text-slate-500 font-medium tracking-wide mt-2">
                        File and track campus concerns easily.
                    </p>
                </div>

                <button
                    onClick={() => setIsModalOpen(true)}
                    className="flex items-center space-x-2 px-6 py-3.5 bg-primary-600 text-white rounded-2xl font-black shadow-lg shadow-primary-200 hover:bg-primary-700 hover:-translate-y-1 transition-all active:scale-95"
                >
                    <Plus size={20} />
                    <span>File New Grievance</span>
                </button>
            </header>

            {/* Filters */}
            <div className="flex bg-white p-1.5 border border-slate-100 rounded-2xl shadow-sm self-start overflow-x-auto">
                {['All', ...statusOptions].map(status => (
                    <button
                        key={status}
                        onClick={() => setActiveFilter(status)}
                        className={`px-5 py-2.5 rounded-xl font-bold whitespace-nowrap transition-all ${activeFilter === status ? 'bg-slate-900 text-white shadow-lg shadow-slate-200' : 'text-slate-400 hover:text-slate-600'}`}
                    >
                        {status}
                    </button>
                ))}
            </div>

            {/* Status Feedback */}
            <AnimatePresence>
                {status.message && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className={`p-4 rounded-2xl border-2 flex items-center space-x-3 ${status.type === 'success' ? 'bg-emerald-50 border-emerald-100 text-emerald-700' : 'bg-rose-50 border-rose-100 text-rose-700'}`}
                    >
                        {status.type === 'success' ? <CheckCircle2 size={20} /> : <XCircle size={20} />}
                        <span className="font-bold">{status.message}</span>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Grievances List */}
            <div className="grid grid-cols-1 gap-6">
                {loading ? (
                    <div className="flex flex-col items-center justify-center py-20 grayscale opacity-30">
                        <div className="w-16 h-16 border-4 border-slate-200 border-t-primary-500 rounded-full animate-spin mb-4"></div>
                        <p className="font-bold text-slate-400">Loading grievances...</p>
                    </div>
                ) : filteredGrievances.length > 0 ? (
                    filteredGrievances.map((complaint) => (
                        <Card key={complaint._id} className="group border-none shadow-xl shadow-slate-200/50 hover:shadow-2xl transition-all overflow-visible">
                            <div className="flex flex-col lg:flex-row gap-8">
                                <div className="flex-1 space-y-6">
                                    <div className="flex flex-wrap items-center gap-4">
                                        <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ring-1 ${getStatusStyle(complaint.status)}`}>
                                            {complaint.status}
                                        </span>
                                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 bg-slate-50 px-3 py-1.5 rounded-full">
                                            {complaint.category}
                                        </span>
                                        <span className="ml-auto flex items-center space-x-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                                            <Clock size={12} />
                                            <span>{new Date(complaint.createdAt).toLocaleDateString()}</span>
                                        </span>
                                    </div>

                                    <div className="space-y-2">
                                        <h2 className="text-2xl font-black text-slate-800 flex items-center gap-3">
                                            {complaint.title}
                                            {complaint.status === 'Resolved' && <CheckCircle2 size={24} className="text-emerald-500" />}
                                        </h2>
                                        <p className="text-slate-500 font-medium leading-relaxed">
                                            {complaint.description}
                                        </p>
                                    </div>

                                    {complaint.resolutionRemarks && (
                                        <div className="p-5 bg-slate-50 rounded-2xl border-l-4 border-emerald-500">
                                            <p className="text-xs font-black text-emerald-600 uppercase tracking-widest mb-1">Resolution Note</p>
                                            <p className="text-slate-600 font-bold text-sm italic">"{complaint.resolutionRemarks}"</p>
                                        </div>
                                    )}

                                    <div className="pt-4 border-t border-slate-50 flex items-center justify-between">
                                        <div className="flex items-center space-x-3">
                                            <div className="w-8 h-8 bg-primary-50 rounded-lg flex items-center justify-center text-primary-600 font-black text-xs border border-primary-100 uppercase">
                                                {complaint.studentId?.name?.charAt(0)}
                                            </div>
                                            <div className="flex flex-col">
                                                <span className="text-xs font-black text-slate-800 leading-none">{complaint.studentId?.name}</span>
                                                <span className="text-[10px] font-bold text-slate-400 capitalize">{complaint.studentId?.email}</span>
                                            </div>
                                        </div>

                                        <div className="flex items-center space-x-2">
                                            <button className="p-2 text-slate-400 hover:text-primary-600 hover:bg-primary-50 rounded-xl transition-all flex items-center space-x-2">
                                                <MessageCircle size={18} />
                                                <span className="text-xs font-black">History</span>
                                            </button>
                                            <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-xl transition-all">
                                                <Paperclip size={18} />
                                            </button>
                                        </div>
                                    </div>
                                </div>

                                {/* Management Actions for Admin/Staff/HOD */}
                                {user.role !== 'student' && complaint.status !== 'Resolved' && complaint.status !== 'Rejected' && (
                                    <div className="lg:w-64 border-l border-slate-50 lg:pl-8 space-y-4">
                                        <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 flex items-center gap-2">
                                            <Shield size={12} />
                                            <span>Resolution Actions</span>
                                        </h4>
                                        <div className="grid grid-cols-1 gap-3">
                                            <button
                                                onClick={() => updateStatus(complaint._id, 'Under Review')}
                                                className="w-full py-3 bg-amber-50 text-amber-600 rounded-xl text-xs font-black hover:bg-amber-100 transition-all border border-amber-100"
                                            >
                                                Start Review
                                            </button>
                                            <button
                                                onClick={() => updateStatus(complaint._id, 'In Progress')}
                                                className="w-full py-3 bg-blue-50 text-blue-600 rounded-xl text-xs font-black hover:bg-blue-100 transition-all border border-blue-100"
                                            >
                                                Mark Progress
                                            </button>
                                            <button
                                                onClick={() => {
                                                    const remarks = prompt('Enter resolution remarks:');
                                                    if (remarks) updateStatus(complaint._id, 'Resolved', remarks);
                                                }}
                                                className="w-full py-3 bg-emerald-600 text-white rounded-xl text-xs font-black hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-100"
                                            >
                                                Resolve Now
                                            </button>
                                            <button
                                                onClick={() => {
                                                    const reason = prompt('Enter rejection reason:');
                                                    if (reason) updateStatus(complaint._id, 'Rejected', reason);
                                                }}
                                                className="w-full py-3 text-rose-500 hover:bg-rose-50 rounded-xl text-xs font-black transition-all"
                                            >
                                                Reject Case
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </Card>
                    ))
                ) : (
                    <div className="text-center py-24 bg-white rounded-3xl border-2 border-dashed border-slate-100">
                        <div className="w-20 h-20 bg-slate-50 rounded-2xl flex items-center justify-center mx-auto mb-6 text-slate-200 grayscale opacity-40">
                            <CheckCircle2 size={40} />
                        </div>
                        <h3 className="text-2xl font-black text-slate-800">Clear Skies!</h3>
                        <p className="text-slate-400 font-medium mt-2 max-w-sm mx-auto">
                            No grievances found in this category. Everything seems to be operating smoothly on campus.
                        </p>
                    </div>
                )}
            </div>

            {/* Modal */}
            <AnimatePresence>
                {isModalOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-6 sm:p-12">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsModalOpen(false)}
                            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
                        ></motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            className="relative w-full max-w-2xl bg-white rounded-[2rem] shadow-2xl overflow-hidden"
                        >
                            <div className="px-10 py-8 border-b border-slate-50 flex items-center justify-between">
                                <div className="space-y-1">
                                    <h3 className="text-2xl font-black text-slate-800">File a Complaint</h3>
                                    <p className="text-xs font-bold text-slate-400 tracking-wide">Submit your concern to the institutional authorities</p>
                                </div>
                                <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-slate-100 rounded-xl transition-colors">
                                    <X size={24} className="text-slate-400" />
                                </button>
                            </div>

                            <form onSubmit={handleCreate} className="p-10 space-y-8">
                                <div className="space-y-2">
                                    <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-1">Title</label>
                                    <input
                                        type="text"
                                        required
                                        placeholder="Brief summary of the issue..."
                                        className="w-full px-6 py-4 bg-slate-50 border-2 border-transparent focus:border-primary-500 focus:bg-white rounded-2xl font-bold text-slate-800 transition-all outline-none"
                                        value={formData.title}
                                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-1">Category</label>
                                    <div className="relative group">
                                        <select
                                            className="w-full px-6 py-4 bg-slate-50 border-2 border-transparent focus:border-primary-500 focus:bg-white rounded-2xl font-bold text-slate-800 transition-all outline-none appearance-none cursor-pointer"
                                            value={formData.category}
                                            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                        >
                                            {categories.map(c => <option key={c} value={c}>{c}</option>)}
                                        </select>
                                        <ChevronDown className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-400 group-hover:text-primary-500 pointer-events-none transition-colors" size={20} />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-1">Detailed Description</label>
                                    <textarea
                                        required
                                        rows="4"
                                        placeholder="Provide as much detail as possible to help us investigate..."
                                        className="w-full px-6 py-4 bg-slate-50 border-2 border-transparent focus:border-primary-500 focus:bg-white rounded-2xl font-bold text-slate-800 transition-all outline-none resize-none"
                                        value={formData.description}
                                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                    ></textarea>
                                </div>

                                <button
                                    type="submit"
                                    className="w-full py-5 bg-slate-900 text-white rounded-2xl font-black shadow-lg shadow-slate-200 hover:bg-black hover:-translate-y-1 transition-all active:scale-95 flex items-center justify-center space-x-3"
                                >
                                    <Send size={20} />
                                    <span>Submit Grievance</span>
                                </button>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Grievances;
