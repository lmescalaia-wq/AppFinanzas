import React from 'react';
import { Search, Filter, Calendar, ChevronDown, X } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export interface FilterState {
    fechaDesde: string;
    fechaHasta: string;
    tipo: string;
    categorias: string[];
    canales: string[];
    estadoPago: string;
    busqueda: string;
}

interface FilterBarProps {
    filters: FilterState;
    setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
    availableCategorias: string[];
    availableCanales: string[];
}

export const FilterBar: React.FC<FilterBarProps> = ({
    filters,
    setFilters,
    availableCategorias,
    availableCanales
}) => {
    const handleTypeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setFilters(prev => ({ ...prev, tipo: e.target.value }));
    };

    const handleEstadoChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setFilters(prev => ({ ...prev, estadoPago: e.target.value }));
    };

    const toggleCategoria = (cat: string) => {
        setFilters(prev => ({
            ...prev,
            categorias: prev.categorias.includes(cat)
                ? prev.categorias.filter(c => c !== cat)
                : [...prev.categorias, cat]
        }));
    };

    const toggleCanal = (canal: string) => {
        setFilters(prev => ({
            ...prev,
            canales: prev.canales.includes(canal)
                ? prev.canales.filter(c => c !== canal)
                : [...prev.canales, canal]
        }));
    };

    return (
        <div className="bg-card border border-slate-800 rounded-xl p-4 mb-6 shadow-sm">
            <div className="flex flex-wrap gap-4 items-end">
                {/* Búsqueda */}
                <div className="flex-1 min-w-[200px]">
                    <label className="text-xs font-medium text-slate-500 mb-1.5 block uppercase tracking-wider">Buscar por descripción o #</label>
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                        <input
                            type="text"
                            placeholder="Ej: F-2024-001..."
                            className="w-full bg-slate-950 border border-slate-800 rounded-lg py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-accent-primary/20 focus:border-accent-primary/50 transition-all"
                            value={filters.busqueda}
                            onChange={(e) => setFilters(prev => ({ ...prev, busqueda: e.target.value }))}
                        />
                    </div>
                </div>

                {/* Fecha Desde */}
                <div className="w-40">
                    <label className="text-xs font-medium text-slate-500 mb-1.5 block uppercase tracking-wider">Desde</label>
                    <div className="relative">
                        <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
                        <input
                            type="date"
                            className="w-full bg-slate-950 border border-slate-800 rounded-lg py-2 pl-10 pr-3 text-sm focus:outline-none focus:border-accent-primary/50 text-slate-300"
                            value={filters.fechaDesde}
                            onChange={(e) => setFilters(prev => ({ ...prev, fechaDesde: e.target.value }))}
                        />
                    </div>
                </div>

                {/* Fecha Hasta */}
                <div className="w-40">
                    <label className="text-xs font-medium text-slate-500 mb-1.5 block uppercase tracking-wider">Hasta</label>
                    <div className="relative">
                        <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
                        <input
                            type="date"
                            className="w-full bg-slate-950 border border-slate-800 rounded-lg py-2 pl-10 pr-3 text-sm focus:outline-none focus:border-accent-primary/50 text-slate-300"
                            value={filters.fechaHasta}
                            onChange={(e) => setFilters(prev => ({ ...prev, fechaHasta: e.target.value }))}
                        />
                    </div>
                </div>

                {/* Tipo */}
                <div className="w-32">
                    <label className="text-xs font-medium text-slate-500 mb-1.5 block uppercase tracking-wider">Tipo</label>
                    <select
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg py-2 px-3 text-sm focus:outline-none focus:border-accent-primary/50 appearance-none text-slate-300"
                        value={filters.tipo}
                        onChange={handleTypeChange}
                    >
                        <option value="Todos">Todos</option>
                        <option value="Ingreso">Ingreso</option>
                        <option value="Gasto">Gasto</option>
                    </select>
                </div>

                {/* Estado */}
                <div className="w-32">
                    <label className="text-xs font-medium text-slate-500 mb-1.5 block uppercase tracking-wider">Estado</label>
                    <select
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg py-2 px-3 text-sm focus:outline-none focus:border-accent-primary/50 appearance-none text-slate-300"
                        value={filters.estadoPago}
                        onChange={handleEstadoChange}
                    >
                        <option value="Todos">Todos</option>
                        <option value="Pagado">Pagado</option>
                        <option value="Pendiente">Pendiente</option>
                    </select>
                </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-4">
                {/* Categorías Multi-select (simulado con badges) */}
                <div className="flex-1">
                    <label className="text-xs font-medium text-slate-500 mb-2 block uppercase tracking-wider">Filtrar por Categoría</label>
                    <div className="flex flex-wrap gap-2">
                        {availableCategorias.map(cat => (
                            <button
                                key={cat}
                                onClick={() => toggleCategoria(cat)}
                                className={cn(
                                    "px-3 py-1 rounded-full text-xs transition-all border",
                                    filters.categorias.includes(cat)
                                        ? "bg-accent-primary/20 border-accent-primary text-accent-primary font-semibold"
                                        : "bg-slate-900 border-slate-800 text-slate-500 hover:border-slate-700 hover:text-slate-400"
                                )}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Canales Multi-select */}
                <div className="flex-1 border-l border-slate-800 pl-4">
                    <label className="text-xs font-medium text-slate-500 mb-2 block uppercase tracking-wider">Filtrar por Canal</label>
                    <div className="flex flex-wrap gap-2">
                        {availableCanales.map(canal => (
                            <button
                                key={canal}
                                onClick={() => toggleCanal(canal)}
                                className={cn(
                                    "px-3 py-1 rounded-full text-xs transition-all border",
                                    filters.canales.includes(canal)
                                        ? "bg-accent-secondary/20 border-accent-secondary text-accent-secondary font-semibold"
                                        : "bg-slate-900 border-slate-800 text-slate-500 hover:border-slate-700 hover:text-slate-400"
                                )}
                            >
                                {canal}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Botón reset si hay filtros activos */}
            {(filters.categorias.length > 0 || filters.canales.length > 0 || filters.tipo !== 'Todos' || filters.busqueda !== '') && (
                <div className="mt-4 pt-4 border-t border-slate-800 flex justify-end">
                    <button
                        onClick={() => setFilters({
                            fechaDesde: '',
                            fechaHasta: '',
                            tipo: 'Todos',
                            categorias: [],
                            canales: [],
                            estadoPago: 'Todos',
                            busqueda: ''
                        })}
                        className="text-xs text-rose-500 hover:text-rose-400 flex items-center gap-1 font-medium"
                    >
                        <X className="w-3 h-3" />
                        Limpiar filtros
                    </button>
                </div>
            )}
        </div>
    );
};
