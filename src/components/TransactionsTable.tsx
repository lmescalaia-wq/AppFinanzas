import React, { useState } from 'react';
import { ChevronUp, ChevronDown, MoreHorizontal } from 'lucide-react';
import { Transaction } from '../types';
import { formatCurrency, formatDate } from '../utils/dataUtils';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

interface TransactionsTableProps {
    transactions: Transaction[];
}

type SortKey = keyof Transaction;

export const TransactionsTable: React.FC<TransactionsTableProps> = ({ transactions }) => {
    const [sortKey, setSortKey] = useState<SortKey>('fecha');
    const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 7;

    const handleSort = (key: SortKey) => {
        if (sortKey === key) {
            setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
        } else {
            setSortKey(key);
            setSortOrder('desc');
        }
    };

    const sortedData = [...transactions].sort((a, b) => {
        const valA = a[sortKey];
        const valB = b[sortKey];

        if (valA instanceof Date && valB instanceof Date) {
            return sortOrder === 'asc'
                ? valA.getTime() - valB.getTime()
                : valB.getTime() - valA.getTime();
        }

        if (typeof valA === 'string' && typeof valB === 'string') {
            return sortOrder === 'asc'
                ? valA.localeCompare(valB)
                : valB.localeCompare(valA);
        }

        if (typeof valA === 'number' && typeof valB === 'number') {
            return sortOrder === 'asc' ? valA - valB : valB - valA;
        }

        return 0;
    });

    const totalPages = Math.ceil(sortedData.length / itemsPerPage);
    const paginatedData = sortedData.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );

    return (
        <div className="bg-card border border-slate-800 rounded-xl overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-slate-900/50 border-b border-slate-800">
                            <th className="px-5 py-4 text-xs font-semibold text-slate-500 uppercase tracking-widest">
                                <button onClick={() => handleSort('fecha')} className="flex items-center gap-1 hover:text-slate-300 transition-colors">
                                    Fecha {sortKey === 'fecha' && (sortOrder === 'asc' ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />)}
                                </button>
                            </th>
                            <th className="px-5 py-4 text-xs font-semibold text-slate-500 uppercase tracking-widest">Tipo</th>
                            <th className="px-5 py-4 text-xs font-semibold text-slate-500 uppercase tracking-widest">Categoría</th>
                            <th className="px-5 py-4 text-xs font-semibold text-slate-500 uppercase tracking-widest">Canal</th>
                            <th className="px-5 py-4 text-xs font-semibold text-slate-500 uppercase tracking-widest">#</th>
                            <th className="px-5 py-4 text-xs font-semibold text-slate-500 uppercase tracking-widest">
                                <button onClick={() => handleSort('importe')} className="flex items-center gap-1 hover:text-slate-300 transition-colors text-right">
                                    Importe {sortKey === 'importe' && (sortOrder === 'asc' ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />)}
                                </button>
                            </th>
                            <th className="px-5 py-4 text-xs font-semibold text-slate-500 uppercase tracking-widest">Estado</th>
                            <th className="px-5 py-4 text-xs font-semibold text-slate-500 uppercase tracking-widest sr-only">Acciones</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/50">
                        {paginatedData.map((tx) => (
                            <tr key={`${tx.rowNumber}-${tx.referencia}`} className="hover:bg-slate-800/30 transition-colors group">
                                <td className="px-5 py-4 text-sm font-medium text-slate-300">
                                    {formatDate(tx.fecha)}
                                </td>
                                <td className="px-5 py-4">
                                    <span className={cn(
                                        "text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-tighter border",
                                        tx.tipo === 'Ingreso'
                                            ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20"
                                            : "bg-rose-500/10 text-rose-500 border-rose-500/20"
                                    )}>
                                        {tx.tipo}
                                    </span>
                                </td>
                                <td className="px-5 py-4 text-sm text-slate-400 capitalize">{tx.categoria}</td>
                                <td className="px-5 py-4 text-sm text-slate-400 font-medium">{tx.canal}</td>
                                <td className="px-5 py-4 text-xs font-mono text-slate-500">{tx.referencia}</td>
                                <td className={cn(
                                    "px-5 py-4 text-sm font-bold text-right tabular-nums",
                                    tx.importe >= 0 ? "text-emerald-400" : "text-rose-400"
                                )}>
                                    {formatCurrency(tx.importe)}
                                </td>
                                <td className="px-5 py-4">
                                    {tx.estadoPago === 'Pendiente' ? (
                                        <span className="flex items-center gap-1.5 text-amber-500 text-xs font-semibold bg-amber-500/10 px-2 py-1 rounded-md border border-amber-500/20">
                                            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse"></span>
                                            Pendiente
                                        </span>
                                    ) : (
                                        <span className="text-slate-500 text-xs font-medium">Pagado</span>
                                    )}
                                </td>
                                <td className="px-5 py-4 text-right">
                                    <button className="p-1.5 hover:bg-slate-700 rounded-md transition-colors opacity-0 group-hover:opacity-100">
                                        <MoreHorizontal className="w-4 h-4 text-slate-400" />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Pagination */}
            <div className="px-5 py-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-500 font-medium">
                <span>Mostrando {paginatedData.length} de {transactions.length} registros</span>
                <div className="flex gap-2">
                    <button
                        disabled={currentPage === 1}
                        onClick={() => setCurrentPage(prev => prev - 1)}
                        className="px-3 py-1.5 bg-slate-900 border border-slate-800 rounded hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                        Anterior
                    </button>
                    <div className="flex items-center gap-1">
                        <span className="text-slate-300">{currentPage}</span> / <span>{totalPages}</span>
                    </div>
                    <button
                        disabled={currentPage === totalPages}
                        onClick={() => setCurrentPage(prev => prev + 1)}
                        className="px-3 py-1.5 bg-slate-900 border border-slate-800 rounded hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                        Siguiente
                    </button>
                </div>
            </div>
        </div>
    );
};
