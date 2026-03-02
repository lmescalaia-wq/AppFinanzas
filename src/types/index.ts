export interface RawTransaction {
    row_number: number;
    fecha: string;
    tipo: "Ingreso" | "Gasto";
    categoria: string;
    canal: string;
    "#": string;
    "importe (COP)": number;
    "Estado de pago": string;
    "descripcion adicional": string;
}

export interface Transaction {
    rowNumber: number;
    fecha: Date;
    tipo: "Ingreso" | "Gasto";
    categoria: string;
    canal: string;
    referencia: string;
    importe: number;
    estadoPago: string;
    descripcion: string;
}

export interface DashboardStats {
    ingresosTotales: number;
    gastosTotales: number;
    beneficioNeto: number;
    categoriaMasRentable: {
        nombre: string;
        beneficio: number;
    };
    totalOperaciones: number;
    ticketMedioServicio: number;
}

export interface Message {
    id: string;
    role: "user" | "assistant" | "system";
    text: string;
    timestamp: Date;
    status: 'sending' | 'sent' | 'error';
}

export interface ChatSession {
    sessionId: string;
    messages: Message[];
}
