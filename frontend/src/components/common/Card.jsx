import React from 'react';
import { twMerge } from 'tailwind-merge';

const Card = ({ children, title, className = '', hoverable = false, ...props }) => {
    return (
        <div
            className={twMerge(
                'bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden',
                hoverable && 'card-hover',
                className
            )}
            {...props}
        >
            {title && (
                <div className="px-6 py-4 border-b border-slate-50 font-semibold text-slate-800">
                    {title}
                </div>
            )}
            <div className="p-6">
                {children}
            </div>
        </div>
    );
};

export default Card;
