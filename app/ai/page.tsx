'use client';

import React, { useState } from 'react';
import { useChat } from '@ai-sdk/react';
import Header from '../components/Header';
import { ThemeProvider } from '../contexts/CartContext';

export default function ChatPage() {
    // Wrap hook result so we can adapt to different SDK shapes at runtime.
    // Some SDK versions expose different handler names (e.g. setInput, onInputChange, submit).
    // We'll prefer the SDK methods when present and fall back to local state when not.
    const chat = useChat({ api: '/api/ai' } as any) as any;
    const [localInput, setLocalInput] = useState('');

    const messages = chat?.messages ?? [];
    const input = chat?.input ?? localInput;
    const isLoading = chat?.isLoading ?? chat?.loading ?? false;
    const error = chat?.error ?? null;

    // resilient input updater: try SDK handlers, otherwise update local state
    const onInputChange = (e: React.ChangeEvent<HTMLInputElement> | string) => {
        const val = typeof e === 'string' ? e : e.target.value;
        if (val === undefined || val === null) return;

        if (typeof chat?.handleInputChange === 'function') {
            try { return chat.handleInputChange(val); } catch { /* continue to fallbacks */ }
        }
        if (typeof chat?.setInput === 'function') {
            try { return chat.setInput(val); } catch { /* continue */ }
        }
        if (typeof chat?.onInputChange === 'function') {
            try { return chat.onInputChange(val); } catch { /* continue */ }
        }

        // final fallback: local state
        setLocalInput(val);
    };

    // resilient submit: prefer SDK submit/handleSubmit, otherwise preventDefault and no-op
    const onSubmit = async (e?: React.FormEvent<HTMLFormElement>) => {
        if (e && typeof e.preventDefault === 'function') e.preventDefault();

        if (typeof chat?.handleSubmit === 'function') {
            return chat.handleSubmit(e);
        }
        if (typeof chat?.submit === 'function') {
            // some SDKs accept the message string directly
            return chat.submit(input ?? localInput);
        }

        // No SDK submit available — as a minimal fallback we POST to the API route.
        try {
            const body = { message: input ?? localInput };
            await fetch('/api/ai', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
            setLocalInput('');
        } catch (err) {
            console.error('Fallback submit failed', err);
        }
    };

    return (
        <ThemeProvider>
            <Header />
            <div className="min-h-screen bg-teal-50 flex flex-col items-center">
                {/* Error Display (top) */}
                {error && (
                    <div className="bg-red-50 border border-red-200 rounded-lg p-4 m-4 w-full max-w-2xl">
                        <p className="text-red-600 text-center">Error: {error.message}</p>
                    </div>
                )}

                {/* Centered chat card */}
                <div className="flex-1 w-full flex items-center justify-center py-8 px-4">
                    <div className="w-full max-w-2xl bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col h-[70vh] md:h-[72vh] lg:h-[75vh]">
                        {/* Messages (scrollable) */}
                        <div className="flex-1 overflow-y-auto p-6 bg-teal-50">
                            <div className="space-y-4">
                                {(!messages || messages.length === 0) && !isLoading && (
                                    <div className="text-center text-teal-600 py-8">
                                        <p>Start a conversation by typing a message below.</p>
                                    </div>
                                )}

                                {messages && messages.map((message: any) => (
                                    <div
                                        key={message.id}
                                        className={"flex " + (message.role === 'user' ? 'justify-end' : 'justify-start')}>
                                        <div className={"max-w-xs md:max-w-md px-4 py-2 rounded-lg " + (message.role === 'user'
                                            ? 'bg-teal-600 text-white'
                                            : 'bg-white text-teal-900 border border-teal-200')}>
                                            <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                                        </div>
                                    </div>
                                ))}

                                {isLoading && (
                                    <div className="flex justify-start">
                                        <div className="bg-white text-teal-900 border border-teal-200 max-w-xs md:max-w-md px-4 py-2 rounded-lg">
                                            <div className="flex items-center space-x-2">
                                                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-teal-500"></div>
                                                <span className="text-sm">Thinking...</span>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Input area (sticky bottom) */}
                        <div className="bg-white border-t border-teal-100 p-4">
                            <form onSubmit={onSubmit} className="flex gap-3">
                                <input
                                    type="text"
                                    value={input}
                                    onChange={onInputChange}
                                    placeholder="Type your message here..."
                                    disabled={isLoading}
                                    className="flex-1 px-4 py-3 border border-teal-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent bg-white text-teal-900 placeholder-teal-400 disabled:opacity-50"
                                />
                                <button
                                    type="submit"
                                    disabled={isLoading || !(input && input.length > 0)}
                                    className="px-6 py-3 bg-teal-600 text-white rounded-xl hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-semibold shadow-md"
                                >
                                    Send
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </ThemeProvider>
    );
}
