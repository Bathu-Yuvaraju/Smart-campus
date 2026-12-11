import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import Card from '../components/common/Card';
import {
    Lightbulb,
    Plus,
    ThumbsUp,
    MessageSquare,
    Clock,
    CheckCircle2,
    Send,
    X,
    Filter,
    ChevronDown,
    Zap,
    Users
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';

const Suggestions = () => {
    const { user, isAdmin } = useAuth();
    const [suggestions, setSuggestions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [formData, setFormData] = useState({
        title: '',
        description: ''
    });
    const [status, setStatus] = useState({ type: '', message: '' });
    const [filter, setFilter] = useState('All');

    const API_URL = 'http://localhost:5000/api/v1/suggestions';

    useEffect(() => {
        fetchSuggestions();
    }, []);

    const fetchSuggestions = async () => {
        try {
            const res = await axios.get(API_URL);
            setSuggestions(res.data.data);
            setLoading(false);
        } catch (err) {
            console.error('Error fetching suggestions', err);
            setLoading(false);
        }
    };

    const handleCreate = async (e) => {
        e.preventDefault();
        try {
            await axios.post(API_URL, formData);
            setStatus({ type: 'success', message: 'Suggestion posted successfully!' });
            setIsModalOpen(false);
            setFormData({ title: '', description: '' });
            fetchSuggestions();
            setTimeout(() => setStatus({ type: '', message: '' }), 3000);
        } catch (err) {
            setStatus({ type: 'error', message: err.response?.data?.error || 'Failed to post' });
        }
    };

    const handleLike = async (id) => {
        try {
            await axios.put(`${API_URL}/${id}/like`);
            fetchSuggestions();
        } catch (err) {
            console.error('Error liking suggestion', err);
        }
    };

    const updateStatus = async (id, newStatus) => {
        try {
            await axios.put(`${API_URL}/${id}/status`, { status: newStatus });
            fetchSuggestions();
            setStatus({ type: 'success', message: `Status updated to ${newStatus}` });
            setTimeout(() => setStatus({ type: '', message: '' }), 3000);
        } catch (err) {
            setStatus({ type: 'error', message: 'Failed to update status' });
        }
    };

    const filteredSuggestions = suggestions.filter(s =>
        filter === 'All' || s.status === filter
    );

    const getStatusStyle = (status) => {
        switch (status) {
            case 'Implemented': return 'bg-emerald-50 text-emerald-600 ring-emerald-100';
            case 'Approved': return 'bg-blue-50 text-blue-600 ring-blue-100';
            case 'Reviewed': return 'bg-amber-50 text-amber-600 ring-amber-100';
            default: return 'bg-slate-50 text-slate-500 ring-slate-100';
        }
    };

    return (
        <div className="space-y-10 animate-in fade-in duration-700">
            {/* Header */}
            <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-black text-slate-800 tracking-tight leading-tight">
                        Student <span className="text-primary-600">Suggestions</span>
                    </h1>
                    <p className="text-slate-500 font-medium tracking-wide mt-2">
                        Share your ideas to make our campus better. Upvote the best ones!
                    </p>
                </div>

                {user.role === 'student' && (
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="flex items-center space-x-2 px-6 py-3.5 bg-primary-600 text-white rounded-2xl font-black shadow-lg shadow-primary-200 hover:bg-primary-700 hover:-translate-y-1 transition-all active:scale-95"
                    >
                        <Plus size={20} />
                        <span>Share New Idea</span>
                    </button>
                )}
            </header>

            {/* Filters */}
            <div className="flex bg-white p-1.5 border border-slate-100 rounded-2xl shadow-sm self-start overflow-x-auto">
                {['All', 'Submitted', 'Reviewed', 'Approved', 'Implemented'].map(s => (
                    <button
                        key={s}
                        onClick={() => setFilter(s)}
                        className={`px-5 py-2.5 rounded-xl font-bold whitespace-nowrap transition-all ${filter === s ? 'bg-slate-900 text-white shadow-lg shadow-slate-200' : 'text-slate-400 hover:text-slate-600'}`}
                    >
                        {s}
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
                        className={`p-4 rounded-2xl border-2 flex items-center space-x-3 fixed top-10 right-10 z-50 shadow-2xl ${status.type === 'success' ? 'bg-white border-emerald-100 text-emerald-700' : 'bg-white border-rose-100 text-rose-700'}`}
                    >
                        {status.type === 'success' ? <CheckCircle2 size={20} className="text-emerald-500" /> : <X size={20} className="text-rose-500" />}
                        <span className="font-bold">{status.message}</span>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Suggestions Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {loading ? (
                    Array(4).fill(0).map((_, i) => <div key={i} className="h-64 bg-slate-100 animate-pulse rounded-[2rem]"></div>)
                ) : filteredSuggestions.length > 0 ? (
                    filteredSuggestions.map((suggestion) => (
                        <motion.div
                            key={suggestion._id}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                        >
                            <Card className="group border-none shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:shadow-primary-100 transition-all p-0 overflow-hidden rounded-[2rem]">
                                <div className="p-8 space-y-6">
                                    <div className="flex items-center justify-between">
                                        <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ring-1 ${getStatusStyle(suggestion.status)}`}>
                                            {suggestion.status}
                                        </span>
                                        <div className="flex items-center space-x-2 text-slate-400 font-bold text-xs">
                                            <Clock size={14} />
                                            <span>{new Date(suggestion.createdAt).toLocaleDateString()}</span>
                                        </div>
                                    </div>

                                    <div className="space-y-3">
                                        <h2 className="text-2xl font-black text-slate-800 group-hover:text-primary-700 transition-colors leading-tight">
                                            {suggestion.title}
                                        </h2>
                                        <p className="text-slate-500 font-medium leading-relaxed">
                                            {suggestion.description}
                                        </p>
                                    </div>

                                    <div className="flex items-center justify-between pt-6 border-t border-slate-50">
                                        <div className="flex items-center space-x-3">
                                            <div className="w-10 h-10 bg-primary-50 rounded-xl flex items-center justify-center text-primary-600 font-black text-sm border border-primary-100">
                                                {suggestion.studentId?.name?.charAt(0)}
                                            </div>
                                            <div>
                                                <p className="text-sm font-black text-slate-800 leading-none">{suggestion.studentId?.name}</p>
                                                <p className="text-[10px] font-bold text-slate-400 mt-1 uppercase tracking-wider">{suggestion.studentId?.role}</p>
                                            </div>
                                        </div>

                                        <button
                                            onClick={() => handleLike(suggestion._id)}
                                            className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl font-black text-sm transition-all active:scale-95 ${suggestion.likes.includes(user.id)
                                                    ? 'bg-primary-600 text-white shadow-lg shadow-primary-200'
                                                    : 'bg-slate-50 text-slate-400 hover:bg-slate-100 hover:text-slate-600'
                                                }`}
                                        >
                                            <ThumbsUp size={16} className={suggestion.likes.includes(user.id) ? 'fill-current' : ''} />
                                            <span>{suggestion.likes.length}</span>
                                        </button>
                                    </div>

                                    {/* Admin Actions */}
                                    {isAdmin && (
                                        <div className="mt-6 pt-6 border-t-2 border-dashed border-slate-50 flex flex-wrap gap-2">
                                            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 w-full mb-1 flex items-center gap-1.5">
                                                <Zap size={10} />
                                                Review Operations
                                            </span>
                                            {['Reviewed', 'Approved', 'Implemented'].map(status => (
                                                <button
                                                    key={status}
                                                    onClick={() => updateStatus(suggestion._id, status)}
                                                    className="px-3 py-1.5 bg-slate-50 hover:bg-white hover:shadow-md border border-slate-100 hover:border-primary-200 rounded-lg text-[10px] font-black text-slate-500 hover:text-primary-600 transition-all uppercase tracking-wider"
                                                >
                                                    {status}
                                                </button>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </Card>
                        </motion.div>
                    ))
                ) : (
                    <div className="col-span-full text-center py-24 bg-white rounded-[2rem] border-2 border-dashed border-slate-100">
                        <div className="w-20 h-20 bg-slate-50 rounded-2xl flex items-center justify-center mx-auto mb-6 text-slate-200 grayscale opacity-40">
                            <Lightbulb size={40} />
                        </div>
                        <h3 className="text-2xl font-black text-slate-800">The board is quiet...</h3>
                        <p className="text-slate-400 font-medium mt-2 max-w-sm mx-auto">
                            Got a great idea for the college? Be the first to start a conversation!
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
                            className="relative w-full max-w-2xl bg-white rounded-[2.5rem] shadow-2xl overflow-hidden"
                        >
                            <div className="px-10 py-8 border-b border-slate-50 flex items-center justify-between">
                                <div className="space-y-1">
                                    <h3 className="text-2xl font-black text-slate-800">Share Your Idea</h3>
                                    <p className="text-xs font-bold text-slate-400 tracking-wide">Suggestions are community-driven innovations</p>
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
                                        placeholder="What's your idea?"
                                        className="w-full px-6 py-4 bg-slate-50 border-2 border-transparent focus:border-primary-500 focus:bg-white rounded-2xl font-bold text-slate-800 transition-all outline-none"
                                        value={formData.title}
                                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-1">Description</label>
                                    <textarea
                                        required
                                        rows="4"
                                        placeholder="Explain how this will benefit the campus..."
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
                                    <span>Post Suggestion</span>
                                </button>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Suggestions;
