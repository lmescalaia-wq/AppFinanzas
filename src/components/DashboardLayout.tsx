import React from 'react';
import { LayoutDashboard } from 'lucide-react';
import { ChatWidget } from './ChatWidget';

interface DashboardLayoutProps {
    children: React.ReactNode;
    dateRangeText?: string;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children, dateRangeText }) => {
    return (
        <div className="min-h-screen bg-background text-slate-200 flex flex-col relative">
            {/* Header */}
            <header className="h-16 border-b border-slate-800 bg-background/50 backdrop-blur-md sticky top-0 z-50 px-6 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="bg-accent-primary/20 p-2 rounded-lg">
                        <LayoutDashboard className="w-5 h-5 text-accent-primary" />
                    </div>
                    <div>
                        <h1 className="text-lg font-bold tracking-tight">Dashboard Financiero Agencia IA</h1>
                        <p className="text-xs text-slate-500">Control de ingresos, gastos y métricas clave</p>
                    </div>
                </div>

                {dateRangeText && (
                    <div className="hidden sm:flex items-center gap-2 bg-slate-900/50 border border-slate-800 px-3 py-1.5 rounded-full text-xs font-medium text-slate-400">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                        Rango: {dateRangeText}
                    </div>
                )}
            </header>

            {/* Main Content */}
            <main className="flex-1 p-6 max-w-7xl mx-auto w-full">
                {children}
            </main>

            {/* Chat Assistant */}
            <ChatWidget />

            {/* Footer */}
            <footer className="py-6 border-t border-slate-900 text-center text-xs text-slate-600">
                &copy; {new Date().getFullYear()} Agencia IA - Dashboard Financiero Premium
            </footer>
        </div>
    );
};
