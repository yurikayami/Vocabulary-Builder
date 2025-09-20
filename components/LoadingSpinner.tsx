
import React from 'react';

const LoadingSpinner: React.FC = () => {
    return (
        <div className="flex flex-col items-center justify-center text-center p-8 bg-gray-800/50 rounded-lg h-full">
            <div className="w-12 h-12 border-4 border-t-indigo-400 border-gray-600 rounded-full animate-spin"></div>
            <h3 className="mt-4 text-lg font-semibold text-gray-200">Generating Vocabulary...</h3>
            <p className="mt-1 text-sm text-gray-400">The AI is analyzing your text. This may take a moment.</p>
        </div>
    );
};

export default LoadingSpinner;
