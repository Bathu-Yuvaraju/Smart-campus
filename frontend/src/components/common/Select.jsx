import React from 'react';
import { twMerge } from 'tailwind-merge';

const Select = ({ label, options, error, className = '', ...props }) => {
    const errorClasses = error ? 'border-red-500 bg-red-50 focus:border-red-500 focus:ring-red-300' : 'border-slate-300 bg-white focus:border-primary-500 focus:ring-primary-300';

    return (
        <div className="w-full mb-4">
            {label && <label className="block text-sm font-medium text-slate-700 mb-1">{label}</label>}
            <select
                className={twMerge(
                    'w-full px-4 py-2 border rounded-lg shadow-sm transition-all focus:outline-none focus:ring-2 appearance-none bg-no-repeat bg-[right_1rem_center] bg-[length:1em_1em]',
                    errorClasses,
                    className
                )}
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`,
                }}
                {...props}
            >
                {options.map((option) => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
            {error && <p className="mt-1 text-sm text-red-500">{error.message || error}</p>}
        </div>
    );
};

export default Select;
