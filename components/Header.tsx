import React from 'react';

export const Header: React.FC = () => {
    return (
        <header className="py-12">
            <div className="container mx-auto px-4 flex flex-col sm:flex-row items-center justify-center gap-4">
                <h1 className="text-5xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to">
                    FLYLANG
                </h1>
                <p className="text-brand-text-dim text-lg tracking-wide border-l-2 border-brand-border pl-4 mt-1 sm:mt-0">
                    I speak Fluent NOTAM
                </p>
            </div>
        </header>
    );
};