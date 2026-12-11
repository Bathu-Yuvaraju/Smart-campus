import React, { useState, useEffect } from 'react';
import Card from '../components/common/Card';
import { useAuth } from '../context/AuthContext';
import {
    MessageSquare,
    Utensils,
    Bell,
    Calendar,
    ChevronRight,
    ArrowUpRight,
    Clock,
    CheckCircle2,
    XCircle,
    TrendingUp,
    Star,
    Zap,
    Users,
    Lightbulb
} from 'lucide-react';
import { motion } from 'framer-motion';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [stats, setStats] = useState({
        grievances: { open: 0, resolved: 0 },
        orders: 0,
        announcements: [],
        recentActivity: []
    });

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const [gRes, oRes, bRes] = await Promise.all([
                    axios.get('http://localhost:5000/api/v1/grievances'),
                    axios.get('http://localhost:5000/api/v1/canteen/orders'),
                    axios.get('http://localhost:5000/api/v1/broadcasts')
                ]);

                const grievances = gRes.data?.data || [];
                const orders = oRes.data?.data || [];
                const broadcasts = bRes.data?.data || [];

                setStats({
                    grievances: {
                        open: grievances.filter(g => g.status !== 'Resolved').length,
                        resolved: grievances.filter(g => g.status === 'Resolved').length
                    },
                    orders: orders.length,
                    announcements: broadcasts.slice(0, 3),
                    recentActivity: grievances.slice(0, 5)
                });
            } catch (err) {
                console.error('Error fetching dashboard stats', err);
            }
        };

        fetchStats();
    }, []);

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const item = {
        hidden: { y: 20, opacity: 0 },
        show: { y: 0, opacity: 1 }
    };

    return (
        <div className="space-y-10 animate-in fade-in duration-1000">
            <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 group">
                <div className="flex items-center space-x-6">
                    <div className="relative">
                        <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center text-primary-600 border border-primary-200 shadow-inner group-hover:scale-110 transition-transform cursor-pointer">
                            <span className="text-2xl font-black">{user?.name?.charAt(0)}</span>
                        </div>
                        <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-emerald-500 rounded-full border-2 border-white flex items-center justify-center ring-2 ring-emerald-100 animate-pulse">
                            <Zap size={12} className="text-white" />
                        </div>
                    </div>
                    <div>
                        <h1 className="text-4xl font-black text-slate-800 tracking-tight leading-tight">
                            Hey, <span className="text-primary-600">{user?.name}</span> 👋
                        </h1>
                        <p className="text-slate-500 font-medium tracking-wide mt-2">Welcome back to your campus command center.</p>
                    </div>
                </div>
                <div className="flex space-x-4 bg-white p-2 border border-slate-100 rounded-2xl shadow-sm self-start md:self-center">
                    {user?.role !== 'canteen' && (
                        <button
                            onClick={() => navigate('/grievances')}
                            className="flex items-center space-x-2.5 px-5 py-3 bg-primary-50 text-primary-600 rounded-xl font-bold tracking-tight shadow-sm hover:shadow-md transition-all active:scale-95 group/btn"
                        >
                            <MessageSquare size={18} className="group-hover/btn:rotate-12 transition-transform" />
                            <span>File Grievance</span>
                        </button>
                    )}
                    <button className="p-3 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-xl transition-all">
                        <Calendar size={20} />
                    </button>
                </div>
            </header>

            <motion.div
                variants={container}
                initial="hidden"
                animate="show"
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
            >
                {user?.role !== 'canteen' && (
                    <>
                        <motion.div variants={item}>
                            <Card className="border-l-4 border-l-amber-400 group hover:bg-amber-50/10 transition-all hover:border-l-amber-500 hover:shadow-xl hover:shadow-amber-100 relative overflow-hidden" hoverable>
                                <div className="flex items-center justify-between relative z-10">
                                    <div>
                                        <p className="text-xs font-black text-amber-500 uppercase tracking-[0.2em] mb-2">Pending</p>
                                        <h3 className="text-3xl font-black text-slate-800 tracking-tighter">{stats.grievances.open}</h3>
                                        <p className="text-sm font-semibold text-slate-400 mt-1">Open Grievances</p>
                                    </div>
                                    <div className="p-4 bg-amber-50 text-amber-500 rounded-2xl shadow-inner ring-1 ring-amber-100/50 group-hover:rotate-12 transition-transform">
                                        <Clock size={24} />
                                    </div>
                                </div>
                                <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-amber-100/30 rounded-full blur-2xl group-hover:scale-150 transition-transform"></div>
                            </Card>
                        </motion.div>

                        <motion.div variants={item}>
                            <Card className="border-l-4 border-l-emerald-500 group hover:bg-emerald-50/10 transition-all hover:border-l-emerald-600 hover:shadow-xl hover:shadow-emerald-100 relative overflow-hidden" hoverable>
                                <div className="flex items-center justify-between relative z-10">
                                    <div>
                                        <p className="text-xs font-black text-emerald-500 uppercase tracking-[0.2em] mb-2">Resolved</p>
                                        <h3 className="text-3xl font-black text-slate-800 tracking-tighter">{stats.grievances.resolved}</h3>
                                        <p className="text-sm font-semibold text-slate-400 mt-1">Status: Resolved</p>
                                    </div>
                                    <div className="p-4 bg-emerald-50 text-emerald-500 rounded-2xl shadow-inner ring-1 ring-emerald-100/50 group-hover:rotate-12 transition-transform">
                                        <CheckCircle2 size={24} />
                                    </div>
                                </div>
                            </Card>
                        </motion.div>
                    </>
                )}

                <motion.div variants={item}>
                    <Card className="border-l-4 border-l-indigo-500 group hover:bg-indigo-50/10 transition-all hover:border-l-indigo-600 hover:shadow-xl hover:shadow-indigo-100 relative overflow-hidden" hoverable>
                        <div className="flex items-center justify-between relative z-10">
                            <div>
                                <p className="text-xs font-black text-indigo-500 uppercase tracking-[0.2em] mb-2">Dining</p>
                                <h3 className="text-3xl font-black text-slate-800 tracking-tighter">{stats.orders}</h3>
                                <p className="text-sm font-semibold text-slate-400 mt-1">Recent Orders</p>
                            </div>
                            <div className="p-4 bg-indigo-50 text-indigo-500 rounded-2xl shadow-inner ring-1 ring-indigo-100/50 group-hover:rotate-12 transition-transform">
                                <Utensils size={24} />
                            </div>
                        </div>
                    </Card>
                </motion.div>

                <motion.div variants={item}>
                    <Card className="border-l-4 border-l-primary-500 group hover:bg-primary-50/10 transition-all hover:border-l-primary-600 hover:shadow-xl hover:shadow-primary-100 relative overflow-hidden" hoverable>
                        <div className="flex items-center justify-between relative z-10">
                            <div>
                                <p className="text-xs font-black text-primary-500 uppercase tracking-[0.2em] mb-2">Performance</p>
                                <h3 className="text-3xl font-black text-slate-800 tracking-tighter">98%</h3>
                                <p className="text-sm font-semibold text-slate-400 mt-1">Engagement Score</p>
                            </div>
                            <div className="p-4 bg-primary-50 text-primary-500 rounded-2xl shadow-inner ring-1 ring-primary-100/50 group-hover:rotate-12 transition-transform">
                                <TrendingUp size={24} />
                            </div>
                        </div>
                    </Card>
                </motion.div>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                <Card title="Institutional Broadcasts" className="lg:col-span-2 group relative overflow-hidden border-none shadow-2xl shadow-slate-200/50">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary-100 -mr-16 -mt-16 rounded-full blur-3xl opacity-40 group-hover:bg-primary-300 transition-colors"></div>
                    <div className="space-y-6 relative z-10">
                        {stats.announcements.length > 0 ? stats.announcements.map((ann, idx) => (
                            <div key={idx} className="flex gap-6 p-6 hover:bg-slate-50 border border-white hover:border-slate-100 rounded-3xl transition-all group/item hover:shadow-sm hover:-translate-x-1">
                                <div className="p-4 bg-white border border-slate-100 group-hover/item:border-primary-100 rounded-2xl h-fit shadow-sm shadow-slate-100 transition-colors">
                                    <Bell size={24} className="text-primary-500 group-hover/item:rotate-12 transition-transform" />
                                </div>
                                <div className="flex-1">
                                    <div className="flex items-center justify-between mb-3 text-xs font-black uppercase tracking-[0.15em]">
                                        <span className="text-primary-600 bg-primary-50 px-3 py-1.5 rounded-full ring-1 ring-primary-100">{ann.category}</span>
                                        <span className="text-slate-400 font-bold">{new Date(ann.createdAt).toLocaleDateString()}</span>
                                    </div>
                                    <h4 className="font-black text-xl text-slate-800 group-hover/item:text-primary-700 transition-colors mb-2 leading-tight">{ann.title}</h4>
                                    <p className="text-slate-500 text-sm font-medium leading-relaxed">{ann.content}</p>
                                </div>
                            </div>
                        )) : (
                            <div className="text-center py-16">
                                <div className="w-16 h-16 bg-slate-50 border border-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-6 text-slate-300 grayscale opacity-50">
                                    <Bell size={32} />
                                </div>
                                <p className="text-slate-500 font-bold text-lg">Hooray! No new updates.</p>
                                <p className="text-slate-400 text-sm mt-1">Everything seems calm on the campus front.</p>
                            </div>
                        )}
                        <button
                            onClick={() => navigate('/broadcasts')}
                            className="w-full py-4 text-sm font-black text-slate-500 hover:text-primary-600 border border-dashed border-slate-200 hover:border-primary-200 rounded-2xl hover:bg-primary-50/30 transition-all uppercase tracking-[0.2em] flex items-center justify-center space-x-2"
                        >
                            <span>View All Broadcasts</span>
                            <ChevronRight size={16} />
                        </button>
                    </div>
                </Card>

                <div className="space-y-10">
                    {user?.role !== 'canteen' && (
                        <Card title="Grievance History" className="bg-slate-900 border-none shadow-2xl shadow-slate-300 ring-2 ring-slate-800">
                            <div className="space-y-8">
                                {stats.recentActivity.map((activity, idx) => (
                                    <div key={idx} className="flex gap-4 group/activity">
                                        <div className="relative">
                                            <div className={`w-3.5 h-3.5 rounded-full mt-1.5 ring-4 transition-all group-hover/activity:scale-125 ${activity.status === 'Resolved' ? 'bg-emerald-500 ring-emerald-500/20' :
                                                activity.status === 'Rejected' ? 'bg-red-500 ring-red-500/20' :
                                                    'bg-amber-500 ring-amber-500/20'
                                                }`}></div>
                                            {idx !== stats.recentActivity.length - 1 && (
                                                <div className="absolute top-5 left-1/2 -translate-x-1/2 w-0.5 h-10 bg-slate-800"></div>
                                            )}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <h5 className="font-bold text-slate-100 truncate text-[15px] group-hover/activity:text-primary-400 transition-colors leading-tight mb-1">{activity.title}</h5>
                                            <div className="flex items-center space-x-3">
                                                <span className="text-[11px] font-black uppercase text-slate-500 tracking-wider">
                                                    {activity.status}
                                                </span>
                                                <span className="w-1 h-1 bg-slate-700 rounded-full"></span>
                                                <span className="text-[10px] font-bold text-slate-600">
                                                    {new Date(activity.createdAt).toLocaleDateString()}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                                {stats.recentActivity.length === 0 && (
                                    <p className="text-slate-600 text-sm font-bold text-center py-6 border border-dashed border-slate-800 rounded-2xl italic tracking-wide">No recent activity detected.</p>
                                )}
                            </div>
                        </Card>
                    )}

                    <Card className="bg-gradient-to-br from-primary-600 to-indigo-700 text-white border-none shadow-2xl shadow-primary-300 ring-2 ring-white/10 group cursor-pointer overflow-hidden relative">
                        <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 -mr-10 -mt-10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700"></div>
                        <div className="absolute bottom-0 left-0 w-20 h-20 bg-indigo-400/20 -ml-8 -mb-8 rounded-full blur-2xl group-hover:-translate-y-4 transition-transform duration-1000"></div>

                        <div className="relative z-10">
                            <h4 className="font-black text-2xl tracking-tighter leading-tight mb-3">Campus Pro-Tips</h4>
                            <p className="text-white/80 text-sm leading-relaxed font-medium mb-6">Suggestions help improve campus facilities for everyone. Got a new idea?</p>
                            <button
                                onClick={() => navigate('/suggestions')}
                                className="w-full py-3.5 bg-white/10 backdrop-blur-md rounded-xl font-black text-xs uppercase tracking-[0.2em] border border-white/20 hover:bg-white hover:text-primary-600 transition-all flex items-center justify-center space-x-2 shadow-lg shadow-black/20 group-hover:shadow-white/20"
                            >
                                <Lightbulb size={16} />
                                <span>Contribute Idea</span>
                            </button>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
