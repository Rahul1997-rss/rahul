
import React from 'react';
import type { NotamExample } from '../constants';

interface ExampleSelectorProps {
    examples: NotamExample[];
    onSelect: (example: NotamExample) => void;
}

export const ExampleSelector: React.FC<ExampleSelectorProps> = ({ examples, onSelect }) => {
    return (
        <div className="text-center">
            <h2 className="text-lg font-semibold text-slate-300 mb-3">Or, try an example:</h2>
            <div className="flex flex-wrap justify-center gap-2">
                {examples.map((example) => (
                    <button
                        key={example.id}
                        onClick={() => onSelect(example)}
                        className="px-4 py-2 bg-slate-700 text-slate-300 rounded-md hover:bg-brand-primary hover:text-white transition-colors duration-200 text-sm font-medium"
                    >
                        {example.name}
                    </button>
                ))}
            </div>
        </div>
    );
};
