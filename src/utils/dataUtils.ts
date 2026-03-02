import { RawTransaction, Transaction } from '../types';

export const parseFlexibleDate = (dateStr: string): Date => {
    if (!dateStr) return new Date();

    // Check for dd/MM/yyyy (Webhook format)
    if (dateStr.includes('/')) {
        const [day, month, year] = dateStr.split('/').map(Number);
        return new Date(year, month - 1, day);
    }

    // Check for YYYY-MM-DD (Mock/ISO format)
    if (dateStr.includes('-')) {
        const [year, month, day] = dateStr.split('-').map(Number);
        return new Date(year, month - 1, day);
    }

    return new Date(dateStr);
};

export const normalizeTransaction = (raw: RawTransaction): Transaction => {
    const fecha = parseFlexibleDate(raw.fecha);

    return {
        rowNumber: raw.row_number,
        fecha,
        tipo: raw.tipo,
        categoria: raw.categoria,
        canal: raw.canal,
        referencia: raw["#"],
        importe: raw["importe (COP)"],
        estadoPago: raw["Estado de pago"],
        descripcion: raw["descripcion adicional"],
    };
};

export const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat('es-CO', {
        style: 'currency',
        currency: 'COP',
        minimumFractionDigits: 0,
    }).format(amount);
};

export const formatDate = (date: Date): string => {
    return new Intl.DateTimeFormat('es-ES', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
    }).format(date);
};
