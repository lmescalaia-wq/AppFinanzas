# Directiva: Dashboard Financiero Agencia IA

## Objetivo
Construir una aplicación web (SPA) con React y TypeScript que permita visualizar el rendimiento financiero de una agencia de IA a través de métricas clave (KPIs), gráficos interactivos y una tabla de detalle.

## Entradas (Webhook)
- **URL:** https://escala-iactivate-n8n.x3k97m.easypanel.host/webhook/4e740994-5c93-4ab5-ad28-719aba604521
- **Estructura Real (Detectada):** 
    - `row_number`: ID de fila.
    - `fecha`: String (YYYY-MM-DD).
    - `tipo`: "Ingreso" | "Gasto".
    - `categoria`: Texto.
    - `canal`: Texto.
    - `#`: Referencia de factura (TRX-XXXX).
    - `importe (COP)`: Number.
    - `Estado de pago`: "Pagado" | "Vencido" | "Pendiente".
    - `descripcion adicional`: Texto.

## Salidas / Interfaz (UI)
- **Tema:** Oscuro, moderno, profesional (Azul/Morado de acento).
- **KPIs:** Ingresos Totales, Gastos Totales, Beneficio Neto, Categoría más rentable.
- **Gráficos:** Evolución temporal, Barras por categoría, Distribución (Donut), Ingresos por Canal.
- **Tabla:** Paginación, ordenamiento y búsqueda dinámica.

## Pasos Lógicos
1. **Normalización de Datos:**
    - Parsear fechas de string a objeto `Date`.
    - Convertir `Importe (€)` a `number`.
    - Asignar nombres de claves camello (camelCase).
2. **Filtrado Dinámico:**
    - Aplicar filtros de fecha, tipo, categoría, canal y estado de pago de forma combinada.
    - Todos los componentes visuales deben reaccionar al estado de los filtros.
3. **Cálculo de Métricas:**
    - Beneficio Neto = Suma(Ingresos) + Suma(Gastos - negativos).
4. **Visualización:**
    - Asegurar que los gráficos usen valores absolutos para gastos cuando sea necesario para comparar magnitudes.

## Restricciones y Advertencias
- **Formato de Fecha:** El webhook entrega dd/MM/yyyy. No usar el constructor Date directo con este string; parsear manualmente día, mes y año.
- **Importe:** Validar que el string se convierta correctamente a float.
- **Idioma:** Toda la interfaz DEBE estar en ESPAÑOL.
- **Responsive:** La tabla y los gráficos deben ajustarse a diferentes tamaños de pantalla.
- **Errores:** Mostrar mensajes claros si el webhook falla.
