import React, { useState, useEffect, useRef } from 'react';
import { MessageCircle, X, Send, Bot, Loader2, Sparkles } from 'lucide-react';
import api from '../services/api';

const ChatBot = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([]);
    const [conversationHistory, setConversationHistory] = useState([]);
    const [inputText, setInputText] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        if (isOpen) scrollToBottom();
    }, [messages, isOpen]);

    const suggestedQuestions = [
        "How do I create a project?",
        "What can a member do?",
        "How do I assign a task?"
    ];

    const handleSend = async (content) => {
        if (!content.trim() || isLoading) return;

        const userMessage = { role: 'user', content, id: Date.now() };
        setMessages(prev => [...prev, userMessage]);
        setInputText('');
        setIsLoading(true);

        try {
            const res = await api.post('/chat', { 
                message: content, 
                conversationHistory: conversationHistory 
            });

            const botMessage = { role: 'assistant', content: res.data.reply, id: Date.now() + 1 };
            setMessages(prev => [...prev, botMessage]);
            
            // Update history for next turns (max 10)
            const newHistory = [...conversationHistory, { role: 'user', content }, { role: 'assistant', content: res.data.reply }];
            setConversationHistory(newHistory.slice(-10));
        } catch (error) {
            const errorMessage = { 
                role: 'assistant', 
                content: "I'm having trouble connecting right now. Please ensure your Groq API Key is set correctly in the server/.env file.", 
                id: Date.now() + 1 
            };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="fixed bottom-8 right-8 z-[1000] selection:bg-primary selection:text-white">
            {/* Chat Panel */}
            {isOpen && (
                <div className="absolute bottom-20 right-0 w-[360px] h-[520px] bg-white rounded-[32px] shadow-[0_20px_50px_rgba(0,0,0,0.2)] border border-slate-100 flex flex-col overflow-hidden animate-slide-up">
                    {/* Header */}
                    <div className="bg-primary p-6 flex items-center justify-between text-white">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-md">
                                <Bot size={24} />
                            </div>
                            <div>
                                <h3 className="font-black text-sm tracking-tight">TaskFlow Assistant</h3>
                                <div className="flex items-center gap-1.5">
                                    <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                                    <span className="text-[10px] font-black uppercase tracking-widest text-white/60">AI Online</span>
                                </div>
                            </div>
                        </div>
                        <button 
                            onClick={() => setIsOpen(false)}
                            className="p-2 hover:bg-white/10 rounded-full transition-all"
                        >
                            <X size={20} />
                        </button>
                    </div>

                    {/* Messages Area */}
                    <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar bg-slate-50/50">
                        {messages.length === 0 && (
                            <div className="text-center py-10 space-y-6">
                                <div className="w-16 h-16 bg-primary/5 rounded-3xl flex items-center justify-center mx-auto text-primary animate-float">
                                    <Sparkles size={32} />
                                </div>
                                <div>
                                    <p className="text-sm font-black text-slate-800">Welcome to TaskFlow AI</p>
                                    <p className="text-xs text-slate-400 font-medium mt-1">How can I assist your workflow today?</p>
                                </div>
                                <div className="space-y-2 px-4">
                                    {suggestedQuestions.map((q, i) => (
                                        <button
                                            key={i}
                                            onClick={() => handleSend(q)}
                                            className="w-full text-left p-3 text-xs font-bold text-slate-600 bg-white border border-slate-200 rounded-xl hover:border-primary hover:text-primary transition-all shadow-sm"
                                        >
                                            {q}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {messages.map((msg) => (
                            <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} items-end gap-2`}>
                                {msg.role === 'assistant' && (
                                    <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-[10px] font-black text-white shrink-0 shadow-lg shadow-primary/20">
                                        AI
                                    </div>
                                )}
                                <div className={`max-w-[80%] p-4 rounded-2xl text-sm font-medium leading-relaxed shadow-sm ${
                                    msg.role === 'user' 
                                        ? 'bg-primary text-white rounded-br-none' 
                                        : 'bg-white text-slate-700 border border-slate-100 rounded-bl-none'
                                }`}>
                                    {msg.content}
                                </div>
                            </div>
                        ))}
                        
                        {isLoading && (
                            <div className="flex justify-start items-center gap-3">
                                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-[10px] font-black text-white shrink-0">
                                    AI
                                </div>
                                <div className="bg-white p-4 rounded-2xl border border-slate-100 flex gap-1">
                                    <span className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce"></span>
                                    <span className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                                    <span className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce [animation-delay:0.4s]"></span>
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Input Area */}
                    <div className="p-4 bg-white border-t border-slate-100">
                        <div className="relative flex items-center gap-2">
                            <textarea
                                value={inputText}
                                onChange={(e) => setInputText(e.target.value)}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter' && !e.shiftKey) {
                                        e.preventDefault();
                                        handleSend(inputText);
                                    }
                                }}
                                placeholder="Type a message..."
                                rows="1"
                                className="w-full pl-4 pr-12 py-3 bg-slate-100 border-none rounded-2xl focus:ring-2 focus:ring-primary/20 focus:bg-white transition-all text-sm font-medium resize-none custom-scrollbar"
                            />
                            <button 
                                onClick={() => handleSend(inputText)}
                                disabled={!inputText.trim() || isLoading}
                                className="absolute right-2 p-2 bg-primary text-white rounded-xl hover:bg-primary-dark transition-all disabled:opacity-50 disabled:scale-90 active:scale-95 shadow-lg shadow-primary/20"
                            >
                                {isLoading ? <Loader2 className="animate-spin" size={18} /> : <Send size={18} />}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Floating Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className={`w-16 h-16 rounded-full flex items-center justify-center text-white shadow-2xl transition-all duration-500 hover:scale-110 active:scale-90 ${
                    isOpen ? 'bg-slate-800 rotate-90' : 'bg-primary shadow-primary/30'
                }`}
            >
                {isOpen ? <X size={28} /> : <MessageCircle size={28} />}
            </button>
        </div>
    );
};

export default ChatBot;
