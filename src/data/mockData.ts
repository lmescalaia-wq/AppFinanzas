import { RawTransaction } from '../types';

export const MOCK_DATA: RawTransaction[] = [
    {
        row_number: 1,
        fecha: "2024-03-01",
        tipo: "Ingreso",
        categoria: "Servicios",
        canal: "Stripe",
        "#": "TRX-001",
        "importe (COP)": 5000000,
        "Estado de pago": "Pagado",
        "descripcion adicional": "Implementación Agente IA - Cliente A"
    },
    {
        row_number: 2,
        fecha: "2024-03-02",
        tipo: "Gasto",
        categoria: "Infraestructura",
        canal: "AWS",
        "#": "TRX-002",
        "importe (COP)": 1200000,
        "Estado de pago": "Pagado",
        "descripcion adicional": "Servidores de computación marzo"
    },
    {
        row_number: 3,
        fecha: "2024-03-05",
        tipo: "Ingreso",
        categoria: "Consultoría",
        canal: "Transferencia",
        "#": "TRX-003",
        "importe (COP)": 3500000,
        "Estado de pago": "Pagado",
        "descripcion adicional": "Asesoría estratégica automatización"
    },
    {
        row_number: 4,
        fecha: "2024-03-10",
        tipo: "Gasto",
        categoria: "Marketing",
        canal: "Facebook Ads",
        "#": "TRX-004",
        "importe (COP)": 800000,
        "Estado de pago": "Pendiente",
        "descripcion adicional": "Campaña captación leads"
    },
    {
        row_number: 5,
        fecha: "2024-03-15",
        tipo: "Ingreso",
        categoria: "Servicios",
        canal: "PayPal",
        "#": "TRX-005",
        "importe (COP)": 2800000,
        "Estado de pago": "Vencido",
        "descripcion adicional": "Plan de mantenimiento trimestral"
    }
];
