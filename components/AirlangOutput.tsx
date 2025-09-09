import React from 'react';

const DocumentIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-brand-text-dim" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
    </svg>
);


interface AirlangOutputProps {
    output: string;
    isLoading: boolean;
    error: string | null;
}

const LoadingSkeleton: React.FC = () => (
    <div className="space-y-4 animate-pulse-fast p-4">
        <div className="h-4 bg-brand-border rounded w-1/3"></div>
        <div className="space-y-2 pl-4">
            <div className="h-4 bg-brand-border rounded w-1/2"></div>
            <div className="h-4 bg-brand-border rounded w-2/3"></div>
            <div className="h-4 bg-brand-border rounded w-3/4"></div>
            <div className="h-4 bg-brand-border rounded w-1/2"></div>
        </div>
        <div className="h-4 bg-brand-border rounded w-1/4 pt-4"></div>
        <div className="space-y-2 pl-4">
             <div className="h-4 bg-brand-border rounded w-1/2"></div>
            <div className="h-4 bg-brand-border rounded w-2/3"></div>
        </div>
    </div>
);

export const AirlangOutput: React.FC<AirlangOutputProps> = ({ output, isLoading, error }) => {
    return (
        <div className="flex flex-col h-full bg-brand-surface rounded-xl border border-brand-border p-6 mt-8 lg:mt-0">
            <div className="flex items-center gap-3 mb-3">
                <DocumentIcon />
                <h2 className="text-lg font-bold text-brand-text-light">Generated AIRlang</h2>
            </div>
            <div className="flex-grow w-full p-4 bg-brand-bg rounded-lg border-2 border-brand-border min-h-[300px] lg:min-h-[400px]">
                {isLoading && <LoadingSkeleton />}
                {error && <div className="text-red-400 p-4 bg-red-900/20 rounded-md font-mono text-sm">{error}</div>}
                {!isLoading && !error && output && (
                    <pre className="text-brand-text-light font-mono text-sm whitespace-pre-wrap">
                        <code>{output}</code>
                    </pre>
                )}
                {!isLoading && !error && !output && (
                    <div className="flex items-center justify-center h-full text-brand-text-dim">
                        <p>AIRlang code will appear here...</p>
                    </div>
                )}
            </div>
        </div>
    );
};