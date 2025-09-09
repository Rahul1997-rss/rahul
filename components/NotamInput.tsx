import React from 'react';

const RocketIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
        <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
    </svg>
);

const ClearIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);


interface NotamInputProps {
    value: string;
    onChange: (value: string) => void;
    onConvert: () => void;
    onClear: () => void;
    isLoading: boolean;
}

export const NotamInput: React.FC<NotamInputProps> = ({ value, onChange, onConvert, onClear, isLoading }) => {
    return (
        <div className="flex flex-col h-full bg-brand-surface rounded-xl border border-brand-border p-6">
            <label htmlFor="notam-input" className="text-lg font-bold mb-3 text-brand-text-light">
                Raw NOTAM Input
            </label>
            <textarea
                id="notam-input"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder="(G2571/25 NOTAMN..."
                className="flex-grow w-full p-4 bg-brand-bg rounded-lg border-2 border-brand-border focus:ring-2 focus:ring-brand-accent/50 focus:border-brand-accent focus:outline-none transition-colors duration-200 text-brand-text-light font-mono text-sm resize-none min-h-[300px] lg:min-h-[400px]"
                aria-label="Raw NOTAM Input"
            />
            <div className="mt-4 flex items-center gap-3">
                 <button
                    onClick={onConvert}
                    disabled={isLoading || !value.trim()}
                    className="flex-grow flex items-center justify-center gap-2 px-6 py-3 bg-brand-primary-button-bg text-brand-text-light font-bold rounded-lg border border-brand-border hover:bg-brand-primary-button-hover focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-brand-surface focus:ring-brand-accent transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {isLoading ? (
                        <>
                          <div className="w-5 h-5 border-2 border-gray-500 border-t-white rounded-full animate-spin"></div>
                          <span>Analyzing...</span>
                        </>
                    ) : (
                        <>
                           <RocketIcon />
                           <span>Analyze & Generate</span>
                        </>
                    )}
                </button>
                 <button
                    onClick={onClear}
                    className="flex items-center justify-center gap-2 px-4 py-3 bg-transparent text-brand-text-dim rounded-lg hover:bg-brand-primary-button-hover hover:text-brand-text-light focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-brand-surface focus:ring-brand-accent transition-colors duration-200"
                    aria-label="Clear input"
                >
                    <ClearIcon />
                    <span>Clear</span>
                </button>
            </div>
        </div>
    );
};