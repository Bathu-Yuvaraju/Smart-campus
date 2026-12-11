import React from 'react';
import { NavLink } from 'react-router-dom';
import {
    LayoutDashboard,
    MessageSquareWarning,
    Lightbulb,
    Utensils,
    Megaphone,
    LogOut,
    User,
    Settings,
    ChevronRight,
    School
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { twMerge } from 'tailwind-merge';

const Sidebar = () => {
    const { user, logout } = useAuth();

    const menuItems = [
        { name: 'Dashboard', icon: LayoutDashboard, path: '/dashboard', roles: ['student', 'staff', 'hod', 'admin', 'canteen'] },
        { name: 'Grievances', icon: MessageSquareWarning, path: '/grievances', roles: ['student', 'staff', 'hod', 'admin'] },
        { name: 'Suggestions', icon: Lightbulb, path: '/suggestions', roles: ['student', 'staff', 'hod', 'admin'] },
        { name: 'Canteen', icon: Utensils, path: '/canteen', roles: ['student', 'staff', 'hod', 'admin', 'canteen'] },
        { name: 'Announcements', icon: Megaphone, path: '/broadcasts', roles: ['student', 'staff', 'hod', 'admin', 'canteen'] },
    ].filter(item => item.roles.includes(user?.role));

    return (
        <aside className="w-64 h-screen bg-white border-r border-slate-100 flex flex-col fixed left-0 top-0 z-30 transition-transform duration-300 transform">
            <div className="p-6 flex items-center space-x-3">
                <div className="w-10 h-10 bg-primary-500 rounded-xl flex items-center justify-center text-white shadow-lg shadow-primary-200">
                    <School size={24} />
                </div>
                <span className="font-bold text-xl text-slate-800 tracking-tight">Smart Campus</span>
            </div>

            <nav className="flex-1 px-4 space-y-1 overflow-y-auto mt-4">
                {menuItems.map((item) => (
                    <NavLink
                        key={item.name}
                        to={item.path}
                        className={({ isActive }) => twMerge(
                            'group flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200',
                            isActive
                                ? 'bg-primary-50 text-primary-600 shadow-sm shadow-primary-50'
                                : 'text-slate-500 hover:bg-slate-50 hover:text-slate-700'
                        )}
                    >
                        {({ isActive }) => (
                            <>
                                <item.icon className={twMerge(
                                    'mr-3 h-5 w-5 transition-colors',
                                    isActive ? 'text-primary-600' : 'text-slate-400 group-hover:text-slate-600'
                                )} />
                                <span className="flex-1">{item.name}</span>
                                {isActive && <ChevronRight size={14} className="text-primary-400" />}
                            </>
                        )}
                    </NavLink>
                ))}
            </nav>

            <div className="p-4 border-t border-slate-50">
                <div className="flex items-center space-x-3 p-3 bg-slate-50 rounded-xl mb-4">
                    <div className="w-9 h-9 bg-white rounded-lg flex items-center justify-center text-slate-500 border border-slate-100 uppercase font-bold text-xs ring-2 ring-primary-100">
                        {user?.name?.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-slate-800 truncate">{user?.name}</p>
                        <p className="text-xs text-slate-500 truncate capitalize">{user?.role}</p>
                    </div>
                </div>
                <button
                    onClick={logout}
                    className="flex items-center w-full px-4 py-2.5 text-sm font-medium text-red-500 hover:bg-red-50 rounded-xl transition-colors"
                >
                    <LogOut className="mr-3 h-5 w-5" />
                    Logout
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
