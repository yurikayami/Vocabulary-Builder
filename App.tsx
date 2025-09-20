import React, { useState, useCallback } from 'react';
import { generateVocabularyFromText } from './services/geminiService';
import type { VocabularyItem } from './types';
import VocabularyTable from './components/VocabularyTable';
import ActionButton from './components/ActionButton';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorMessage from './components/ErrorMessage';
import { DownloadIcon, SparklesIcon } from './components/icons';

const App: React.FC = () => {
    const [inputText, setInputText] = useState('');
    const [vocabularyList, setVocabularyList] = useState<VocabularyItem[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleGenerate = useCallback(async () => {
        if (!inputText.trim()) {
            setError("Please paste some text into the box before generating.");
            return;
        }
        setIsLoading(true);
        setError(null);
        setVocabularyList([]);

        try {
            const result = await generateVocabularyFromText(inputText);
            setVocabularyList(result);
        } catch (err: unknown) {
            if (err instanceof Error) {
                setError(err.message);
            } else {
                setError("An unexpected error occurred.");
            }
        } finally {
            setIsLoading(false);
        }
    }, [inputText]);

    const handleExport = useCallback(() => {
        if (vocabularyList.length === 0) return;

        const headers = ["No.", "English", "Vietnamese", "IPA", "Example"];
        const csvContent = [
            headers.join(','),
            ...vocabularyList.map((item, index) => [
                index + 1,
                `"${item.english.replace(/"/g, '""')}"`,
                `"${item.vietnamese.replace(/"/g, '""')}"`,
                `"${item.ipa.replace(/"/g, '""')}"`,
                `"${item.example.replace(/"/g, '""')}"`
            ].join(','))
        ].join('\n');

        const blob = new Blob([`\uFEFF${csvContent}`], { type: 'text/csv;charset=utf-8;' }); // Add BOM for Excel compatibility
        const link = document.createElement('a');
        if (link.href) {
            URL.revokeObjectURL(link.href);
        }
        link.href = URL.createObjectURL(blob);
        link.download = 'vocabulary_list.csv';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }, [vocabularyList]);

    const handleDeleteItem = useCallback((indexToDelete: number) => {
        setVocabularyList(currentList => currentList.filter((_, index) => index !== indexToDelete));
    }, []);
    

    const renderOutput = () => {
        if (isLoading) {
            return <LoadingSpinner />;
        }
        if (error) {
            return <ErrorMessage message={error} />;
        }
        if (vocabularyList.length > 0) {
            return (
                <div className="flex flex-col gap-4">
                    <div className="flex justify-between items-center">
                        <h2 className="text-2xl font-semibold text-gray-200">Generated Vocabulary</h2>
                        <ActionButton 
                            onClick={handleExport} 
                            disabled={isLoading} 
                            className="bg-green-600 hover:bg-green-500 disabled:bg-gray-500 focus:ring-green-500"
                        >
                            <DownloadIcon />
                            Export to CSV
                        </ActionButton>
                    </div>
                    <VocabularyTable vocabularyList={vocabularyList} onDeleteItem={handleDeleteItem} />
                </div>
            );
        }
        return (
            <div className="flex flex-col items-center justify-center text-center p-8 bg-gray-800/50 rounded-lg min-h-[200px]">
                <SparklesIcon className="w-12 h-12 text-gray-500 mb-4" />
                <h3 className="text-lg font-semibold text-gray-200">Vocabulary List</h3>
                <p className="mt-1 text-sm text-gray-400">Your generated vocabulary list will appear here.</p>
            </div>
        );
    };

    return (
        <div className="min-h-screen bg-gray-900 text-gray-100 p-4 sm:p-6 lg:p-8">
            <div className="max-w-4xl mx-auto">
                <header className="text-center mb-8">
                    <h1 className="text-4xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-500">
                        AI Vocabulary Generator
                    </h1>
                    <p className="mt-2 text-lg text-gray-400">
                        Paste any article text to extract key vocabulary with translations, phonetics, and examples.
                    </p>
                </header>

                <main className="flex flex-col gap-8">
                    <div className="flex flex-col gap-4">
                        <textarea
                            value={inputText}
                            onChange={(e) => setInputText(e.target.value)}
                            placeholder="Paste your article here..."
                            className="w-full h-72 p-4 bg-gray-800 border-2 border-gray-700 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200"
                            disabled={isLoading}
                            aria-label="Article input text area"
                        />
                        <div className="flex">
                           <ActionButton onClick={handleGenerate} disabled={isLoading}>
                                <SparklesIcon />
                                Generate Vocabulary
                            </ActionButton>
                        </div>
                    </div>

                    <div className="w-full">
                       {renderOutput()}
                    </div>
                </main>
            </div>
        </div>
    );
};

export default App;