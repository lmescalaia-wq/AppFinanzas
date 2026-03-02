import { useState, useEffect } from 'react';
import { RawTransaction, Transaction } from '../types';
import { normalizeTransaction } from '../utils/dataUtils';
import { MOCK_DATA } from '../data/mockData';

const WEBHOOK_URL = 'https://escala-iactivate-n8n.x3k97m.easypanel.host/webhook/4e740994-5c93-4ab5-ad28-719aba604521';

export const useFinanceData = () => {
    const [data, setData] = useState<Transaction[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                const response = await fetch(WEBHOOK_URL);

                let rawData: RawTransaction[] = [];

                if (response.ok) {
                    const text = await response.text();
                    if (text && text.trim()) {
                        try {
                            rawData = JSON.parse(text);
                        } catch (e) {
                            console.warn("Respuesta del webhook no es JSON válido, usando datos de respaldo.");
                            rawData = MOCK_DATA;
                        }
                    } else {
                        console.warn("El webhook devolvió una respuesta vacía, usando datos de respaldo.");
                        rawData = MOCK_DATA;
                    }
                } else {
                    console.warn("Error al cargar datos del servidor (Webhook), usando datos de respaldo.");
                    rawData = MOCK_DATA;
                }

                const normalizedData = rawData.map(normalizeTransaction);

                // Default sort by date descending
                normalizedData.sort((a, b) => b.fecha.getTime() - a.fecha.getTime());

                setData(normalizedData);
                setError(null);
            } catch (err) {
                console.warn("Error en la conexión con el webhook, usando datos de respaldo:", err);
                // Fallback direct to mock data on network error
                const normalizedData = MOCK_DATA.map(normalizeTransaction);
                normalizedData.sort((a, b) => b.fecha.getTime() - a.fecha.getTime());
                setData(normalizedData);
                setError(null); // No mostrar error al usuario, mejor mostrar datos de ejemplo
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    return { data, loading, error };
};
