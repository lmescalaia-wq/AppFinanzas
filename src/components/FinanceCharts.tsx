import React from 'react';
import {
    LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
    BarChart, Bar, Cell, PieChart, Pie,
    AreaChart, Area
} from 'recharts';
import { Transaction } from '../types';
import { formatCurrency, formatDate } from '../utils/dataUtils';

interface ChartSectionProps {
    data: Transaction[];
}

const COLORS = ['#3b82f6', '#8b5cf6', '#06b6d4', '#ec4899', '#f59e0b', '#10b981'];

export const FinanceCharts: React.FC<ChartSectionProps> = ({ data }) => {
    // 1. Data for Time Evolution (Line Chart)
    // Needs to group by date
    const evolutionData = data.reduce((acc: any[], current) => {
        const dateStr = formatDate(current.fecha);
        let day = acc.find(d => d.date === dateStr);
        if (!day) {
            day = { date: dateStr, rawDate: current.fecha, ingresos: 0, gastos: 0 };
            acc.push(day);
        }

        if (current.tipo === 'Ingreso') {
            day.ingresos += current.importe;
        } else {
            day.gastos += Math.abs(current.importe);
        }
        return acc;
    }, []).sort((a, b) => a.rawDate.getTime() - b.rawDate.getTime());

    // 2. Data for Category Bars
    const categoryData = data.reduce((acc: any[], current) => {
        let cat = acc.find(c => c.name === current.categoria);
        if (!cat) {
            cat = { name: current.categoria, ingresos: 0, gastos: 0 };
            acc.push(cat);
        }

        if (current.tipo === 'Ingreso') {
            cat.ingresos += current.importe;
        } else {
            cat.gastos += Math.abs(current.importe);
        }
        return acc;
    }, []).sort((a, b) => (b.ingresos + b.gastos) - (a.ingresos + a.gastos));

    // 3. Data for Donut (Income Distribution)
    const incomeData = data
        .filter(t => t.tipo === 'Ingreso')
        .reduce((acc: any[], current) => {
            let cat = acc.find(c => c.name === current.categoria);
            if (!cat) {
                cat = { name: current.categoria, value: 0 };
                acc.push(cat);
            }
            cat.value += current.importe;
            return acc;
        }, []).sort((a, b) => b.value - a.value);

    // 4. Data for Channel Bars (Horizontal)
    const channelData = data
        .filter(t => t.tipo === 'Ingreso')
        .reduce((acc: any[], current) => {
            let ch = acc.find(c => c.name === current.canal);
            if (!ch) {
                ch = { name: current.canal, value: 0 };
                acc.push(ch);
            }
            ch.value += current.importe;
            return acc;
        }, []).sort((a, b) => b.value - a.value);

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
            {/* Evolution temporal */}
            <div className="bg-card border border-slate-800 rounded-xl p-6 shadow-sm">
                <h3 className="text-sm font-semibold text-slate-400 mb-6 uppercase tracking-wider">Evolución Temporal</h3>
                <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={evolutionData}>
                            <defs>
                                <linearGradient id="colorIngresos" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                </linearGradient>
                                <linearGradient id="colorGastos" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.3} />
                                    <stop offset="95%" stopColor="#f43f5e" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                            <XAxis dataKey="date" stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} />
                            <YAxis stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} tickFormatter={(val) => `€${val}`} />
                            <Tooltip
                                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '8px' }}
                                itemStyle={{ fontSize: '12px' }}
                                formatter={(val: number) => formatCurrency(val)}
                            />
                            <Legend verticalAlign="top" height={36} iconType="circle" />
                            <Area type="monotone" dataKey="ingresos" name="Ingresos" stroke="#3b82f6" fillOpacity={1} fill="url(#colorIngresos)" strokeWidth={2} />
                            <Area type="monotone" dataKey="gastos" name="Gastos" stroke="#f43f5e" fillOpacity={1} fill="url(#colorGastos)" strokeWidth={2} />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Barras por categoría */}
            <div className="bg-card border border-slate-800 rounded-xl p-6 shadow-sm">
                <h3 className="text-sm font-semibold text-slate-400 mb-6 uppercase tracking-wider">Flujo por Categoría</h3>
                <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={categoryData} margin={{ left: -20 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                            <XAxis dataKey="name" stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} />
                            <YAxis stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} />
                            <Tooltip
                                cursor={{ fill: '#ffffff05' }}
                                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '8px' }}
                                formatter={(val: number) => formatCurrency(val)}
                            />
                            <Legend verticalAlign="top" height={36} iconType="rect" />
                            <Bar dataKey="ingresos" name="Ingresos" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={20} />
                            <Bar dataKey="gastos" name="Gastos" fill="#8b5cf6" radius={[4, 4, 0, 0]} barSize={20} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Distribución de ingresos (Pie/Donut) */}
            <div className="bg-card border border-slate-800 rounded-xl p-6 shadow-sm">
                <h3 className="text-sm font-semibold text-slate-400 mb-6 uppercase tracking-wider">Distribución de Ingresos</h3>
                <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={incomeData}
                                cx="50%"
                                cy="50%"
                                innerRadius={60}
                                outerRadius={80}
                                paddingAngle={5}
                                dataKey="value"
                                nameKey="name"
                                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                                labelLine={false}
                            >
                                {incomeData.map((_entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip
                                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '8px' }}
                                formatter={(val: number) => formatCurrency(val)}
                            />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Canales (Horizontal) */}
            <div className="bg-card border border-slate-800 rounded-xl p-6 shadow-sm">
                <h3 className="text-sm font-semibold text-slate-400 mb-6 uppercase tracking-wider">Ingresos por Canal</h3>
                <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={channelData} layout="vertical" margin={{ left: 40 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" horizontal={true} vertical={false} />
                            <XAxis type="number" hide />
                            <YAxis dataKey="name" type="category" stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} width={80} />
                            <Tooltip
                                cursor={{ fill: '#ffffff05' }}
                                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '8px' }}
                                formatter={(val: number) => formatCurrency(val)}
                            />
                            <Bar dataKey="value" name="Ingresos" fill="#06b6d4" radius={[0, 4, 4, 0]} barSize={30} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
};
