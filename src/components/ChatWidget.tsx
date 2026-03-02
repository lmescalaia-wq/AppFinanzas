import React, { useState, useEffect, useRef } from 'react';
import { MessageCircle, X, Send, Bot, User, Loader2 } from 'lucide-react';
import { Message } from '../types';
import { animate, motion, AnimatePresence } from 'framer-motion';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

const N8N_CHAT_WEBHOOK = 'https://escala-iactivate-n8n.x3k97m.easypanel.host/webhook/3a8eec63-ccaf-4454-8dda-40e2b6e8c50d';
const SESSION_KEY = 'ia_chat_session_id';

export const ChatWidget: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([]);
    const [inputValue, setInputValue] = useState('');
    const [isSending, setIsSending] = useState(false);
    const [sessionId, setSessionId] = useState('');

    const messagesEndRef = useRef<HTMLDivElement>(null);

    // Initialize session ID
    useEffect(() => {
        let sid = localStorage.getItem(SESSION_KEY);
        if (!sid) {
            sid = crypto.randomUUID();
            localStorage.setItem(SESSION_KEY, sid);
        }
        setSessionId(sid);
    }, []);

    // Auto-scroll to bottom
    useEffect(() => {
        if (messagesEndRef.current) {
            messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
        }
    }, [messages]);

    const handleSendMessage = async (e?: React.FormEvent) => {
        if (e) e.preventDefault();
        if (!inputValue.trim() || isSending) return;

        const userText = inputValue.trim();
        setInputValue('');

        const userMsg: Message = {
            id: crypto.randomUUID(),
            role: 'user',
            text: userText,
            timestamp: new Date(),
            status: 'sent'
        };

        setMessages(prev => [...prev, userMsg]);
        setIsSending(true);

        try {
            const response = await fetch(N8N_CHAT_WEBHOOK, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    sessionId,
                    userMessage: userText
                })
            });

            if (!response.ok) throw new Error('Network response was not ok');

            const data = await response.json();

            // Extract the message text from the response (handling array or object with 'output' or 'reply')
            let botText = 'No hay respuesta del asistente.';
            if (Array.isArray(data) && data.length > 0) {
                botText = data[0].output || data[0].reply || botText;
            } else if (data && typeof data === 'object') {
                botText = data.output || data.reply || botText;
            }

            const botMsg: Message = {
                id: crypto.randomUUID(),
                role: 'assistant',
                text: botText,
                timestamp: new Date(),
                status: 'sent'
            };

            setMessages(prev => [...prev, botMsg]);
        } catch (error) {
            console.error('Chat error:', error);
            const errorMsg: Message = {
                id: crypto.randomUUID(),
                role: 'system',
                text: 'Ha ocurrido un error al conectar con el asistente IA. Inténtalo de nuevo más tarde.',
                timestamp: new Date(),
                status: 'error'
            };
            setMessages(prev => [...prev, errorMsg]);
        } finally {
            setIsSending(false);
        }
    };

    return (
        <div className="fixed bottom-6 right-6 z-[9999]">
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.95 }}
                        className="mb-4 w-[calc(100vw-3rem)] sm:w-[400px] h-[60vh] sm:h-[500px] bg-card border border-slate-800 rounded-2xl shadow-2xl flex flex-col overflow-hidden"
                    >
                        {/* Header */}
                        <div className="p-4 border-b border-slate-800 bg-slate-900/50 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="bg-accent-primary/20 p-2 rounded-lg">
                                    <Bot className="w-5 h-5 text-accent-primary" />
                                </div>
                                <div className="text-left">
                                    <h4 className="text-sm font-bold text-slate-200">Asistente IA Contable</h4>
                                    <p className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold">Online ahora</p>
                                </div>
                            </div>
                            <button
                                onClick={() => setIsOpen(false)}
                                className="p-2 hover:bg-slate-800 rounded-lg transition-colors text-slate-500"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        {/* Messages Area */}
                        <div className="flex-1 overflow-y-auto p-4 space-y-4 scroll-smooth">
                            {messages.length === 0 && (
                                <div className="flex flex-col items-center justify-center h-full text-center p-6 text-slate-500">
                                    <div className="bg-slate-900 p-4 rounded-full mb-4">
                                        <Bot className="w-8 h-8 opacity-20" />
                                    </div>
                                    <p className="text-sm">¡Hola! Soy tu asistente financiero. Pregúntame sobre tus métricas, ingresos o gastos.</p>
                                </div>
                            )}

                            {messages.map((msg) => (
                                <div
                                    key={msg.id}
                                    className={cn(
                                        "flex w-full",
                                        msg.role === 'user' ? "justify-end" : "justify-start"
                                    )}
                                >
                                    <div className={cn(
                                        "max-w-[85%] rounded-2xl p-3 text-sm shadow-sm",
                                        msg.role === 'user'
                                            ? "bg-accent-primary text-white rounded-tr-none"
                                            : msg.role === 'system'
                                                ? "bg-rose-500/10 border border-rose-500/20 text-rose-400 text-center w-full rounded-none italic"
                                                : "bg-slate-800 text-slate-200 rounded-tl-none border border-slate-700"
                                    )}>
                                        {msg.text}
                                        <div className={cn(
                                            "text-[10px] mt-1 opacity-50",
                                            msg.role === 'user' ? "text-right" : "text-left"
                                        )}>
                                            {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                        </div>
                                    </div>
                                </div>
                            ))}

                            {isSending && (
                                <div className="flex justify-start">
                                    <div className="bg-slate-800 border border-slate-700 text-slate-400 rounded-2xl rounded-tl-none p-3 text-sm flex items-center gap-2">
                                        <Loader2 className="w-3 h-3 animate-spin" />
                                        <span>Escribiendo...</span>
                                    </div>
                                </div>
                            )}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Input Area */}
                        <div className="p-4 bg-slate-900/30 border-t border-slate-800">
                            <form
                                onSubmit={handleSendMessage}
                                className="relative flex items-center gap-2"
                            >
                                <textarea
                                    disabled={isSending}
                                    rows={1}
                                    value={inputValue}
                                    onChange={(e) => setInputValue(e.target.value)}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter' && !e.shiftKey) {
                                            e.preventDefault();
                                            handleSendMessage();
                                        }
                                    }}
                                    placeholder="Escribe tu consulta..."
                                    className="flex-1 bg-slate-950 border border-slate-800 rounded-xl py-2.5 px-4 pr-12 text-sm focus:outline-none focus:ring-2 focus:ring-accent-primary/20 focus:border-accent-primary/50 transition-all resize-none disabled:opacity-50"
                                />
                                <button
                                    type="submit"
                                    disabled={!inputValue.trim() || isSending}
                                    className="absolute right-2 p-1.5 bg-accent-primary text-white rounded-lg hover:bg-accent-primary/90 disabled:opacity-30 transition-all active:scale-95"
                                >
                                    <Send className="w-4 h-4" />
                                </button>
                            </form>
                            <p className="text-[9px] text-center text-slate-600 mt-2 uppercase tracking-widest font-bold">IA Assistant v1.0</p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Bubble Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className={cn(
                    "w-14 h-14 rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 active:scale-90",
                    isOpen
                        ? "bg-slate-800 text-slate-400 rotate-90"
                        : "bg-accent-primary text-white hover:bg-accent-primary/90 hover:shadow-glow"
                )}
            >
                {isOpen ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}

                {!isOpen && (
                    <span className="absolute top-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-background rounded-full"></span>
                )}
            </button>
        </div>
    );
};
