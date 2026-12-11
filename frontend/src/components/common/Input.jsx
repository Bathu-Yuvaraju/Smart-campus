import React from 'react';
import { twMerge } from 'tailwind-merge';

const Input = ({ label, type = 'text', placeholder, error, className = '', ...props }) => {
    const errorClasses = error ? 'border-red-500 bg-red-50 focus:border-red-500 focus:ring-red-300' : 'border-slate-300 bg-white focus:border-primary-500 focus:ring-primary-300';

    return (
        <div className="w-full mb-4">
            {label && <label className="block text-sm font-medium text-slate-700 mb-1">{label}</label>}
            <input
                type={type}
                placeholder={placeholder}
                className={twMerge(
                    'w-full px-4 py-2 border rounded-lg shadow-sm transition-all focus:outline-none focus:ring-2',
                    errorClasses,
                    className
                )}
                {...props}
            />
            {error && <p className="mt-1 text-sm text-red-500">{error.message || error}</p>}
        </div>
    );
};

export default Input;
