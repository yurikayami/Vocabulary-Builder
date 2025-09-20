
import React from 'react';

interface ActionButtonProps {
    onClick: () => void;
    disabled?: boolean;
    children: React.ReactNode;
    className?: string;
    icon?: React.ReactNode;
}

const ActionButton: React.FC<ActionButtonProps> = ({ onClick, disabled = false, children, className = '', icon }) => {
    return (
        <button
            onClick={onClick}
            disabled={disabled}
            className={`
                flex items-center justify-center gap-2 px-6 py-3 font-semibold text-white rounded-lg shadow-md
                transition-all duration-300 ease-in-out
                bg-indigo-600 hover:bg-indigo-500
                disabled:bg-gray-500 disabled:cursor-not-allowed disabled:opacity-70
                focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-indigo-500
                ${className}
            `}
        >
            {icon}
            {children}
        </button>
    );
};

export default ActionButton;
