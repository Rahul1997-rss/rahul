import React, { useState, useCallback, useEffect } from 'react';
import { Header } from './components/Header';
import { NotamInput } from './components/NotamInput';
import { AirlangOutput } from './components/AirlangOutput';
import { EXAMPLES } from './constants';
import { convertNotamToAirlang } from './services/geminiService';

const App: React.FC = () => {
    const [notamInput, setNotamInput] = useState<string>('');
    const [airlangOutput, setAirlangOutput] = useState<string>('');
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        // Load the first example on initial render
        setNotamInput(EXAMPLES[0].notam);
    }, []);

    const handleConvert = useCallback(async () => {
        if (!notamInput.trim()) {
            setError('Please enter a NOTAM to analyze.');
            return;
        }
        setIsLoading(true);
        setError(null);
        setAirlangOutput('');

        try {
            const result = await convertNotamToAirlang(notamInput);
            setAirlangOutput(result);
        } catch (err) {
            console.error(err);
            setError('Failed to generate AIRlang. The AI model might be unavailable or an error occurred. Please try again.');
        } finally {
            setIsLoading(false);
        }
    }, [notamInput]);
    
    const handleClear = useCallback(() => {
        setNotamInput('');
        setAirlangOutput('');
        setError(null);
    }, []);

    return (
        <div className="min-h-screen bg-brand-bg text-brand-text-light font-sans">
            <Header />
            <main className="container mx-auto px-4 pb-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 lg:gap-8">
                    <NotamInput 
                        value={notamInput} 
                        onChange={setNotamInput} 
                        onConvert={handleConvert}
                        onClear={handleClear}
                        isLoading={isLoading}
                    />
                    <AirlangOutput 
                        output={airlangOutput}
                        isLoading={isLoading}
                        error={error}
                    />
                </div>
            </main>
            <footer className="text-center py-4 text-brand-text-dim text-sm">
                <p>Powered by Google Gemini. For informational purposes only.</p>
            </footer>
        </div>
    );
};

export default App;