import React, { useState, useMemo } from 'react';
import { useFinanceData } from './hooks/useFinanceData';
import { DashboardLayout } from './components/DashboardLayout';
import { KpiCard } from './components/KpiCard';
import { FilterBar, FilterState } from './components/FilterBar';
import { FinanceCharts } from './components/FinanceCharts';
import { TransactionsTable } from './components/TransactionsTable';
import { formatCurrency, formatDate } from './utils/dataUtils';
import { TrendingUp, TrendingDown, Wallet, Star, Hash, Loader2, AlertCircle } from 'lucide-react';

const App: React.FC = () => {
    const { data, loading, error } = useFinanceData();

    const [filters, setFilters] = useState<FilterState>({
        fechaDesde: '',
        fechaHasta: '',
        tipo: 'Todos',
        categorias: [],
        canales: [],
        estadoPago: 'Todos',
        busqueda: ''
    });

    // Calculate available filters from data
    const { availableCategorias, availableCanales } = useMemo(() => {
        const cats = new Set<string>();
        const chans = new Set<string>();
        data.forEach(t => {
            cats.add(t.categoria);
            chans.add(t.canal);
        });
        return {
            availableCategorias: Array.from(cats).sort(),
            availableCanales: Array.from(chans).sort()
        };
    }, [data]);

    // Filtering logic
    const filteredData = useMemo(() => {
        return data.filter(t => {
            // Búsqueda por texto (# o descripción)
            const matchesSearch = filters.busqueda === '' ||
                t.referencia.toLowerCase().includes(filters.busqueda.toLowerCase()) ||
                t.descripcion.toLowerCase().includes(filters.busqueda.toLowerCase());

            // Filtro de Tipo
            const matchesType = filters.tipo === 'Todos' || t.tipo === filters.tipo;

            // Filtro de Estado
            const matchesEstado = filters.estadoPago === 'Todos' || t.estadoPago === filters.estadoPago;

            // Filtro de Categoría (Multi)
            const matchesCat = filters.categorias.length === 0 || filters.categorias.includes(t.categoria);

            // Filtro de Canal (Multi)
            const matchesCanal = filters.canales.length === 0 || filters.canales.includes(t.canal);

            // Filtro de Fechas
            const date = t.fecha;
            const matchesDesde = filters.fechaDesde === '' || date >= new Date(filters.fechaDesde);
            const matchesHasta = filters.fechaHasta === '' || date <= new Date(filters.fechaHasta);

            return matchesSearch && matchesType && matchesEstado && matchesCat && matchesCanal && matchesDesde && matchesHasta;
        });
    }, [data, filters]);

    // KPI Calculations
    const stats = useMemo(() => {
        const ingresos = filteredData
            .filter(t => t.tipo === 'Ingreso')
            .reduce((sum, t) => sum + t.importe, 0);

        const gastos = filteredData
            .filter(t => t.tipo === 'Gasto')
            .reduce((sum, t) => sum + Math.abs(t.importe), 0);

        const beneficio = ingresos - gastos;

        // Categoría más rentable
        const catPerf = filteredData.reduce((acc: Record<string, number>, t) => {
            acc[t.categoria] = (acc[t.categoria] || 0) + (t.tipo === 'Ingreso' ? t.importe : -t.importe);
            return acc;
        }, {});

        let bestCat = { nombre: 'N/A', beneficio: 0 };
        Object.entries(catPerf).forEach(([nombre, val]) => {
            if (val > bestCat.beneficio) {
                bestCat = { nombre, beneficio: val };
            }
        });

        // Ticket medio servicios
        const servicios = filteredData.filter(t => t.categoria.toLowerCase() === 'servicios');
        const ticketMedio = servicios.length > 0
            ? servicios.reduce((sum, t) => sum + t.importe, 0) / servicios.length
            : 0;

        return {
            ingresos,
            gastos,
            beneficio,
            bestCat,
            count: filteredData.length,
            ticketMedio
        };
    }, [filteredData]);

    if (loading) {
        return (
            <div className="min-h-screen bg-background flex flex-col items-center justify-center text-slate-400">
                <Loader2 className="w-10 h-10 animate-spin text-accent-primary mb-4" />
                <p className="text-sm font-medium animate-pulse">Cargando datos financieros...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen bg-background flex flex-col items-center justify-center text-rose-500">
                <AlertCircle className="w-12 h-12 mb-4" />
                <h2 className="text-xl font-bold mb-2">Error</h2>
                <p className="text-sm border border-rose-500/20 bg-rose-500/5 px-4 py-2 rounded-lg">{error}</p>
                <button
                    onClick={() => window.location.reload()}
                    className="mt-6 px-4 py-2 bg-slate-900 border border-slate-800 rounded-lg text-slate-300 hover:bg-slate-800 transition-colors"
                >
                    Reintentar
                </button>
            </div>
        );
    }

    return (
        <DashboardLayout
            dateRangeText={filters.fechaDesde && filters.fechaHasta ? `${formatDate(new Date(filters.fechaDesde))} - ${formatDate(new Date(filters.fechaHasta))}` : 'Todo el periodo'}
        >
            {/* Filtros */}
            <FilterBar
                filters={filters}
                setFilters={setFilters}
                availableCategorias={availableCategorias}
                availableCanales={availableCanales}
            />

            {/* KPIs Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <KpiCard
                    title="Ingresos Totales"
                    value={formatCurrency(stats.ingresos)}
                    icon={<TrendingUp className="w-5 h-5" />}
                    subtitle="Suma de todos los ingresos filtrados"
                />
                <KpiCard
                    title="Gastos Totales"
                    value={formatCurrency(stats.gastos)}
                    icon={<TrendingDown className="w-5 h-5 text-rose-500" />}
                    subtitle="Magnitud total de egresos"
                />
                <KpiCard
                    title="Beneficio Neto"
                    value={formatCurrency(stats.beneficio)}
                    icon={<Wallet className="w-5 h-5" />}
                    trend={{
                        value: stats.beneficio >= 0 ? 'Resultado Positivo' : 'Resultado Negativo',
                        isPositive: stats.beneficio >= 0
                    }}
                    className={stats.beneficio >= 0 ? "border-emerald-500/20 shadow-emerald-500/5" : "border-rose-500/20 shadow-rose-500/5"}
                />
                <KpiCard
                    title="Categoría más rentable"
                    value={stats.bestCat.nombre}
                    icon={<Star className="w-5 h-5 text-amber-500" />}
                    subtitle={`Beneficio: ${formatCurrency(stats.bestCat.beneficio)}`}
                />
            </div>

            {/* Métricas secundarias */}
            <div className="flex gap-4 mb-8">
                <div className="flex items-center gap-2 text-xs text-slate-500 bg-slate-900/40 px-3 py-1.5 rounded-lg border border-slate-800">
                    <Hash className="w-3 h-3" />
                    <span className="font-bold text-slate-300">{stats.count}</span> Operaciones
                </div>
                {stats.ticketMedio > 0 && (
                    <div className="flex items-center gap-2 text-xs text-slate-500 bg-slate-900/40 px-3 py-1.5 rounded-lg border border-slate-800">
                        Ticket Medio (Servicios): <span className="font-bold text-accent-primary">{formatCurrency(stats.ticketMedio)}</span>
                    </div>
                )}
            </div>

            {/* Gráficos */}
            <section className="mb-10">
                <div className="flex items-center gap-2 mb-4">
                    <div className="w-1 h-5 bg-accent-primary rounded-full"></div>
                    <h2 className="text-lg font-bold">Análisis Visual</h2>
                </div>
                <FinanceCharts data={filteredData} />
            </section>

            {/* Tabla */}
            <section className="mb-10">
                <div className="flex items-center gap-2 mb-4">
                    <div className="w-1 h-5 bg-accent-secondary rounded-full"></div>
                    <h2 className="text-lg font-bold">Detalle de Transacciones</h2>
                </div>
                <TransactionsTable transactions={filteredData} />
            </section>
        </DashboardLayout>
    );
};

export default App;
