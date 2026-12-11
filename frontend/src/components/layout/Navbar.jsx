import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { Bell, Search, Settings, HelpCircle, User } from 'lucide-react';

const Navbar = () => {
    const { user } = useAuth();

    return (
        <header className="h-20 bg-white/80 backdrop-blur-md border-b border-slate-100 flex items-center justify-between px-8 sticky top-0 z-20 shadow-sm shadow-slate-50">
            <div className="flex-1 max-w-lg lg:max-w-2xl relative">
                <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                <input
                    type="search"
                    placeholder="Search for complaints, orders, or updates..."
                    className="w-full pl-12 pr-4 py-2.5 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary-300 transition-all text-sm text-slate-700 shadow-inner shadow-slate-100/10"
                />
            </div>

            <div className="flex items-center space-x-6">
                <div className="flex items-center space-x-4">
                    <button className="p-2.5 text-slate-500 hover:bg-slate-50 hover:text-primary-600 rounded-xl transition-all relative group">
                        <Bell size={20} />
                        <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white ring-2 ring-red-100 ring-offset-2"></span>
                        <span className="absolute top-12 left-1/2 -translate-x-1/2 px-2 py-1 bg-slate-800 text-white text-[10px] rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                            Notifications
                        </span>
                    </button>
                    <button className="p-2.5 text-slate-500 hover:bg-slate-50 hover:text-primary-600 rounded-xl transition-all group relative">
                        <HelpCircle size={20} />
                        <span className="absolute top-12 left-1/2 -translate-x-1/2 px-2 py-1 bg-slate-800 text-white text-[10px] rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
                            Help Center
                        </span>
                    </button>
                </div>

                <div className="h-8 w-px bg-slate-100 mx-2"></div>

                <div className="flex items-center space-x-4 pl-2">
                    <div className="text-right flex flex-col items-end">
                        <span className="text-sm font-bold text-slate-800 leading-tight">{user?.name}</span>
                        <span className="text-[11px] font-medium text-slate-500 tracking-wide uppercase">{user?.department} • {user?.role}</span>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Navbar;
