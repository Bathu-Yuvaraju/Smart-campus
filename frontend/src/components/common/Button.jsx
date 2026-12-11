import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

const Button = ({ children, onClick, type = 'button', variant = 'primary', className = '', ...props }) => {
    const variants = {
        primary: 'bg-primary-500 text-white hover:bg-primary-600 focus:ring-primary-300',
        secondary: 'bg-slate-200 text-slate-700 hover:bg-slate-300 focus:ring-slate-400',
        danger: 'bg-red-500 text-white hover:bg-red-600 focus:ring-red-300',
        success: 'bg-emerald-500 text-white hover:bg-emerald-600 focus:ring-emerald-300',
        outline: 'border border-slate-300 text-slate-700 hover:bg-slate-50 focus:ring-slate-300',
    };

    return (
        <button
            type={type}
            onClick={onClick}
            className={twMerge(
                'px-4 py-2 rounded-lg font-medium shadow-sm transition-all focus:outline-none focus:ring-2 disabled:opacity-50 disabled:cursor-not-allowed',
                variants[variant],
                className
            )}
            {...props}
        >
            {children}
        </button>
    );
};

export default Button;
