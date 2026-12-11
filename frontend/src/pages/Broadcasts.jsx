import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import Card from '../components/common/Card';
import {
    Megaphone,
    Plus,
    Calendar,
    User,
    Tag,
    Filter,
    Send,
    Bell,
    CheckCircle2,
    X
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';

const Broadcasts = () => {
    const { user, isAdmin } = useAuth();
    const [broadcasts, setBroadcasts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [formData, setFormData] = useState({
        title: '',
        content: '',
        category: 'General Notices',
        targetAudience: 'All'
    });
    const [status, setStatus] = useState({ type: '', message: '' });

    useEffect(() => {
        fetchBroadcasts();
    }, []);

    const fetchBroadcasts = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/v1/broadcasts');
            setBroadcasts(res.data.data);
            setLoading(false);
        } catch (err) {
            console.error('Error fetching broadcasts', err);
            setLoading(false);
        }
    };

    const handleCreate = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5000/api/v1/broadcasts', formData);
            setStatus({ type: 'success', message: 'Announcement broadcasted successfully!' });
            setIsModalOpen(false);
            setFormData({ title: '', content: '', category: 'General Notices', targetAudience: 'All' });
            fetchBroadcasts();
            setTimeout(() => setStatus({ type: '', message: '' }), 3000);
        } catch (err) {
            setStatus({ type: 'error', message: err.response?.data?.error || 'Failed to post' });
        }
    };

    const categories = ['Exams', 'Academic Updates', 'Events', 'General Notices'];
    const audiences = ['Student', 'Staff', 'All'];

    return (
        <div className="space-y-10 animate-in fade-in duration-700">
            {/* Header */}
            <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-black text-slate-800 tracking-tight leading-tight">
                        Campus <span className="text-primary-600">Announcements</span>
                    </h1>
                    <p className="text-slate-500 font-medium tracking-wide mt-2">
                        Stay updated with the latest institutional broadcasts and notices.
                    </p>
                </div>

                {isAdmin && (
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="flex items-center space-x-2 px-6 py-3.5 bg-primary-600 text-white rounded-2xl font-black shadow-lg shadow-primary-200 hover:bg-primary-700 hover:-translate-y-1 transition-all active:scale-95"
                    >
                        <Plus size={20} />
                        <span>Post Announcement</span>
                    </button>
                )}
            </header>

            {/* Status Messages */}
            <AnimatePresence>
                {status.message && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className={`p-4 rounded-2xl border-2 flex items-center space-x-3 ${status.type === 'success'
                                ? 'bg-emerald-50 border-emerald-100 text-emerald-700'
                                : 'bg-rose-50 border-rose-100 text-rose-700'
                            }`}
                    >
                        {status.type === 'success' ? <CheckCircle2 size={20} /> : <X size={20} />}
                        <span className="font-bold">{status.message}</span>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Broadcasts List */}
            <div className="grid grid-cols-1 gap-8">
                {loading ? (
                    <div className="flex flex-col items-center justify-center py-20 grayscale opacity-30">
                        <div className="w-16 h-16 border-4 border-slate-200 border-t-primary-500 rounded-full animate-spin mb-4"></div>
                        <p className="font-bold text-slate-400">Loading broadcasts...</p>
                    </div>
                ) : broadcasts.length > 0 ? (
                    broadcasts.map((broadcast) => (
                        <motion.div
                            key={broadcast._id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                        >
                            <Card className="group relative overflow-hidden border-none shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:shadow-primary-100 transition-all">
                                <div className="absolute top-0 right-0 w-48 h-48 bg-primary-50 -mr-24 -mt-24 rounded-full blur-3xl opacity-50 group-hover:bg-primary-100 transition-colors"></div>

                                <div className="flex flex-col md:flex-row gap-8 relative z-10">
                                    <div className="p-5 bg-white border border-slate-100 group-hover:border-primary-100 rounded-2xl h-fit shadow-sm transition-colors self-start">
                                        <Megaphone size={32} className="text-primary-500 group-hover:rotate-12 transition-transform" />
                                    </div>

                                    <div className="flex-1 space-y-4">
                                        <div className="flex flex-wrap items-center gap-4 text-xs font-black uppercase tracking-wider">
                                            <span className="flex items-center space-x-1.5 text-primary-600 bg-primary-50 px-3 py-1.5 rounded-full ring-1 ring-primary-100">
                                                <Tag size={12} />
                                                <span>{broadcast.category}</span>
                                            </span>
                                            <span className="flex items-center space-x-1.5 text-slate-400 bg-slate-50 px-3 py-1.5 rounded-full ring-1 ring-slate-100">
                                                <User size={12} />
                                                <span>To: {broadcast.targetAudience}</span>
                                            </span>
                                            <span className="flex items-center space-x-1.5 text-slate-400 font-bold ml-auto">
                                                <Calendar size={14} />
                                                <span>{new Date(broadcast.createdAt).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
                                            </span>
                                        </div>

                                        <h2 className="text-2xl font-black text-slate-800 group-hover:text-primary-700 transition-colors leading-tight">
                                            {broadcast.title}
                                        </h2>

                                        <p className="text-slate-500 font-medium leading-relaxed text-lg">
                                            {broadcast.content}
                                        </p>

                                        <div className="pt-4 flex items-center gap-4 text-xs font-bold text-slate-400">
                                            <span className="flex items-center space-x-1">
                                                <CheckCircle2 size={12} className="text-emerald-500" />
                                                <span>Verified Institutional Node</span>
                                            </span>
                                            <span className="w-1 h-1 bg-slate-200 rounded-full"></span>
                                            <span>Posted by: {broadcast.publishedBy?.name}</span>
                                        </div>
                                    </div>
                                </div>
                            </Card>
                        </motion.div>
                    ))
                ) : (
                    <div className="text-center py-24 bg-white rounded-3xl border-2 border-dashed border-slate-100">
                        <div className="w-20 h-20 bg-slate-50 rounded-2xl flex items-center justify-center mx-auto mb-6 text-slate-200 grayscale opacity-40">
                            <Bell size={40} />
                        </div>
                        <h3 className="text-2xl font-black text-slate-800">No active broadcasts</h3>
                        <p className="text-slate-400 font-medium mt-2 max-w-sm mx-auto">
                            The notification center is quiet right now. Check back later for academic and event updates.
                        </p>
                    </div>
                )}
            </div>

            {/* Post Modal */}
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
                                <h3 className="text-2xl font-black text-slate-800">New Announcement</h3>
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
                                        placeholder="e.g. End Semester Exam Schedule 2024"
                                        className="w-full px-6 py-4 bg-slate-50 border-2 border-transparent focus:border-primary-500 focus:bg-white rounded-2xl font-bold text-slate-800 transition-all outline-none"
                                        value={formData.title}
                                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-1">Category</label>
                                        <select
                                            className="w-full px-6 py-4 bg-slate-50 border-2 border-transparent focus:border-primary-500 focus:bg-white rounded-2xl font-bold text-slate-800 transition-all outline-none appearance-none"
                                            value={formData.category}
                                            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                        >
                                            {categories.map(c => <option key={c} value={c}>{c}</option>)}
                                        </select>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-1">Target Audience</label>
                                        <select
                                            className="w-full px-6 py-4 bg-slate-50 border-2 border-transparent focus:border-primary-500 focus:bg-white rounded-2xl font-bold text-slate-800 transition-all outline-none appearance-none"
                                            value={formData.targetAudience}
                                            onChange={(e) => setFormData({ ...formData, targetAudience: e.target.value })}
                                        >
                                            {audiences.map(a => <option key={a} value={a}>{a}</option>)}
                                        </select>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-1">Content</label>
                                    <textarea
                                        required
                                        rows="4"
                                        placeholder="Details of the announcement..."
                                        className="w-full px-6 py-4 bg-slate-50 border-2 border-transparent focus:border-primary-500 focus:bg-white rounded-2xl font-bold text-slate-800 transition-all outline-none resize-none"
                                        value={formData.content}
                                        onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                                    ></textarea>
                                </div>

                                <button
                                    type="submit"
                                    className="w-full py-5 bg-slate-900 text-white rounded-2xl font-black shadow-lg shadow-slate-200 hover:bg-black hover:-translate-y-1 transition-all active:scale-95 flex items-center justify-center space-x-3"
                                >
                                    <Send size={20} />
                                    <span>Broadcast Now</span>
                                </button>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Broadcasts;
