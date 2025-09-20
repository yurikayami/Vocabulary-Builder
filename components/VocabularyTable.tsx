import React from 'react';
import type { VocabularyItem } from '../types';
import { TrashIcon } from './icons';

interface VocabularyTableProps {
    vocabularyList: VocabularyItem[];
    onDeleteItem: (index: number) => void;
}

const VocabularyTable: React.FC<VocabularyTableProps> = ({ vocabularyList, onDeleteItem }) => {
    return (
        <div className="overflow-x-auto bg-gray-800 rounded-lg shadow-lg">
            <table className="min-w-full text-sm text-left text-gray-300">
                <thead className="text-xs text-gray-300 uppercase bg-gray-700/50">
                    <tr>
                        <th scope="col" className="px-4 py-3 w-12 text-center">No.</th>
                        <th scope="col" className="px-6 py-3">English</th>
                        <th scope="col" className="px-6 py-3">Vietnamese</th>
                        <th scope="col" className="px-6 py-3">IPA</th>
                        <th scope="col" className="px-6 py-3">Example</th>
                        <th scope="col" className="px-4 py-3 text-right">Action</th>
                    </tr>
                </thead>
                <tbody>
                    {vocabularyList.map((item, index) => (
                        <tr key={`${item.english}-${index}`} className="border-b border-gray-700 hover:bg-gray-700/30 transition-colors duration-200">
                            <td className="px-4 py-4 text-center text-gray-400">{index + 1}</td>
                            <td className="px-6 py-4 font-medium text-white">{item.english}</td>
                            <td className="px-6 py-4">{item.vietnamese}</td>
                            <td className="px-6 py-4 font-mono text-indigo-300">{item.ipa}</td>
                            <td className="px-6 py-4 text-gray-400 italic">"{item.example}"</td>
                            <td className="px-4 py-4 text-right">
                                <button
                                    onClick={() => onDeleteItem(index)}
                                    className="p-1 text-gray-400 hover:text-red-400 rounded-full hover:bg-red-900/20 transition-all duration-200"
                                    aria-label={`Delete word "${item.english}"`}
                                >
                                    <TrashIcon className="w-5 h-5" />
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default VocabularyTable;