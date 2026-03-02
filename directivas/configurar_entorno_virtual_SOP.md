# DIRECTIVA: CONFIGURAR_ENTORNO_VIRTUAL_SOP

> **Script Asociado:** `scripts/configurar_entorno_virtual.py`
> **Última Actualización:** 2026-02-16
> **Estado:** ACTIVO

---

## 1. Objetivos y Alcance
*Configurar un entorno virtual Python para los scripts del proyecto APP FINANZAS y asegurar que todas las dependencias estén instaladas correctamente.*

- **Objetivo Principal:** Crear un entorno virtual Python aislado en `.venv` dentro del proyecto y activarlo automáticamente para utilizarlo en futuros scripts Python.
- **Criterio de Éxito:** 
  - El directorio `.venv` existe en la raíz del proyecto
  - El entorno virtual contiene todas las dependencias de `requirements.txt` (si existe)
  - Se genera un archivo `.env.example` si no existe
  - El script muestra la ruta del ejecutable Python del entorno virtual

## 2. Especificaciones de Entrada/Salida (I/O)

### Entradas (Inputs)
- **Ruta del Proyecto:** 
  - `c:\Antigravity\APP FINANZAS` - Directorio raíz del proyecto
- **Archivos Opcionales:**
  - `requirements.txt` - Si existe, instalar las dependencias listadas
  - `.env` - Archivo de configuración de variables de entorno (no se modifica)

### Salidas (Outputs)
- **Artefactos Generados:**
  - `.venv/` - Directorio del entorno virtual con Python y pip
  - `.env.example` - Plantilla de variables de entorno (si no existe)
  - `requirements.txt` - Archivo de dependencias (si no existe, se crea vacío)
- **Retorno de Consola:** 
  - Confirmación de creación del entorno virtual
  - Ruta del ejecutable Python
  - Comando de activación para Windows y Unix

## 3. Flujo Lógico (Algoritmo)

### Paso 1: Verificación de Python
- Verificar que Python 3 esté instalado en el sistema
- Obtener la versión de Python disponible
- Validar que sea Python 3.6 o superior

### Paso 2: Creación del Entorno Virtual
- Ubicarse en la raíz del proyecto (`c:\Antigravity\APP FINANZAS`)
- Ejecutar `python -m venv .venv` para crear el entorno virtual
- Verificar que el directorio `.venv` se haya creado correctamente

### Paso 3: Instalación de Dependencias
- Activar el entorno virtual
- Si existe `requirements.txt`:
  - Actualizar pip a la última versión
  - Instalar todas las dependencias listadas
- Si NO existe `requirements.txt`:
  - Crear un archivo vacío para futuras dependencias

### Paso 4: Configuración de Variables de Entorno
- Si NO existe `.env.example`:
  - Crear plantilla con ejemplos de variables comunes
- Informar al usuario sobre la necesidad de configurar `.env` si es necesario

### Paso 5: Verificación y Reporte
- Confirmar que el entorno virtual está funcional
- Mostrar la ruta del ejecutable Python del entorno virtual
- Proveer instrucciones de activación para futuros usos

## 4. Herramientas y Librerías
*Lista de dependencias permitidas.*
- **Módulos Python Estándar:** 
  - `venv` - Creación del entorno virtual
  - `subprocess` - Ejecución de comandos del sistema
  - `os` - Operaciones del sistema de archivos
  - `sys` - Información del sistema y rutas
  - `pathlib` - Manejo moderno de rutas

## 5. Restricciones y Casos Borde (Edge Cases)

### Limitaciones Conocidas
- **Windows vs Unix:** Los comandos de activación difieren entre sistemas operativos
  - Windows: `.venv\Scripts\activate.bat` o `.venv\Scripts\Activate.ps1`
  - Unix/Mac: `source .venv/bin/activate`
- **Permisos:** En sistemas con políticas de ejecución restrictivas (PowerShell), puede ser necesario ajustar permisos

### Errores Comunes y Soluciones
- **Error: Python no encontrado**
  - Causa: Python no está instalado o no está en el PATH
  - Solución: Instalar Python 3.x y agregarlo al PATH del sistema
  
- **Error: pip no actualiza correctamente**
  - Causa: Versión antigua de pip o problemas de conectividad
  - Solución: Usar `python -m pip install --upgrade pip` dentro del venv

- **Error: requirements.txt con dependencias incompatibles**
  - Causa: Versiones conflictivas de librerías
  - Solución: Revisar y corregir manualmente el archivo requirements.txt

### Validaciones Requeridas
- Verificar que Python 3.6+ esté disponible
- Confirmar permisos de escritura en el directorio del proyecto
- Verificar conectividad a internet para descargar paquetes (si hay requirements.txt)

## 6. Protocolo de Errores y Aprendizajes (Memoria Viva)

| Fecha | Error Detectado | Causa Raíz | Solución/Parche Aplicado |
|-------|-----------------|------------|--------------------------|
| 16/02/2026 | Directiva creada | Inicio del proyecto | Primera versión de la directiva |

> **Nota de Implementación:** Si encuentras un nuevo error durante la ejecución, primero arréglalo en el script, y luego documenta la regla aquí para evitar regresiones futuras.

## 7. Ejemplos de Uso

```bash
# Ejecución estándar (desde cualquier Python disponible)
python scripts/configurar_entorno_virtual.py

# Después de crear el venv, activarlo:
# En Windows (CMD):
.venv\Scripts\activate.bat

# En Windows (PowerShell):
.venv\Scripts\Activate.ps1

# En Unix/Mac:
source .venv/bin/activate
```

## 8. Checklist de Pre-Ejecución
- [x] Python 3.6+ instalado en el sistema
- [x] Permisos de escritura en el directorio del proyecto
- [ ] Conexión a internet (solo si hay requirements.txt con dependencias)

## 9. Checklist Post-Ejecución
- [ ] Directorio `.venv` creado
- [ ] `requirements.txt` existe (aunque sea vacío)
- [ ] `.env.example` existe
- [ ] Script muestra comando de activación correcto para el SO
- [ ] Directiva actualizada con nuevos aprendizajes (si aplica)

## 10. Notas Adicionales

**Nota importante sobre el proyecto APP FINANZAS:**
- Este proyecto es híbrido: tiene componentes Node.js (frontend React/Vite) y Python (scripts)
- El entorno virtual Python es SOLO para los scripts en `scripts/`
- El frontend ya tiene sus dependencias en `node_modules/` (npm)
- NO confundir ambos ecosistemas

**Estructura esperada después de la ejecución:**
```
c:\Antigravity\APP FINANZAS\
├── .venv/              ← Entorno virtual Python (nuevo)
├── node_modules/       ← Dependencias Node (ya existe)
├── directivas/
├── scripts/
├── requirements.txt    ← Dependencias Python
├── .env.example        ← Plantilla de variables
├── package.json        ← Dependencias Node
└── ...
```
