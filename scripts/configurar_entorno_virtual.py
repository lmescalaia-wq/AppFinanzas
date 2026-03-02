#!/usr/bin/env python3
"""
Script: Configurar Entorno Virtual
Directiva: directivas/configurar_entorno_virtual_SOP.md
Descripción: Crea un entorno virtual Python para el proyecto APP FINANZAS
"""

import os
import sys
import subprocess
from pathlib import Path


def print_header(message):
    """Imprime un encabezado formateado"""
    print("\n" + "=" * 70)
    print(f"  {message}")
    print("=" * 70)


def print_step(step_number, message):
    """Imprime un paso del proceso"""
    print(f"\n[Paso {step_number}] {message}")


def check_python_version():
    """Verifica que Python 3.6+ esté disponible"""
    print_step(1, "Verificando versión de Python...")
    
    version_info = sys.version_info
    version_str = f"{version_info.major}.{version_info.minor}.{version_info.micro}"
    
    print(f"✓ Python {version_str} detectado")
    
    if version_info.major < 3 or (version_info.major == 3 and version_info.minor < 6):
        print("✗ ERROR: Se requiere Python 3.6 o superior")
        sys.exit(1)
    
    return version_str


def get_project_root():
    """Obtiene la ruta raíz del proyecto"""
    # El script está en scripts/, el proyecto está un nivel arriba
    script_dir = Path(__file__).parent
    project_root = script_dir.parent
    return project_root


def create_virtual_environment(project_root):
    """Crea el entorno virtual en .venv"""
    print_step(2, "Creando entorno virtual...")
    
    venv_path = project_root / ".venv"
    
    if venv_path.exists():
        print(f"⚠ El entorno virtual ya existe en: {venv_path}")
        response = input("¿Deseas recrearlo? (s/N): ").strip().lower()
        if response != 's':
            print("✓ Usando entorno virtual existente")
            return venv_path
        else:
            print("→ Eliminando entorno virtual anterior...")
            import shutil
            shutil.rmtree(venv_path)
    
    print(f"→ Creando entorno virtual en: {venv_path}")
    
    try:
        subprocess.run(
            [sys.executable, "-m", "venv", str(venv_path)],
            check=True,
            cwd=str(project_root)
        )
        print(f"✓ Entorno virtual creado exitosamente")
        return venv_path
    except subprocess.CalledProcessError as e:
        print(f"✗ ERROR al crear entorno virtual: {e}")
        sys.exit(1)


def get_venv_python(venv_path):
    """Obtiene la ruta del ejecutable Python del entorno virtual"""
    if sys.platform == "win32":
        python_path = venv_path / "Scripts" / "python.exe"
    else:
        python_path = venv_path / "bin" / "python"
    
    return python_path


def install_dependencies(venv_python, project_root):
    """Instala dependencias desde requirements.txt"""
    print_step(3, "Gestionando dependencias...")
    
    requirements_file = project_root / "requirements.txt"
    
    # Actualizar pip primero
    print("→ Actualizando pip...")
    try:
        subprocess.run(
            [str(venv_python), "-m", "pip", "install", "--upgrade", "pip"],
            check=True,
            capture_output=True
        )
        print("✓ Pip actualizado")
    except subprocess.CalledProcessError as e:
        print(f"⚠ Advertencia: No se pudo actualizar pip: {e}")
    
    # Instalar dependencias si existe requirements.txt
    if requirements_file.exists():
        print(f"→ Instalando dependencias desde {requirements_file.name}...")
        try:
            subprocess.run(
                [str(venv_python), "-m", "pip", "install", "-r", str(requirements_file)],
                check=True
            )
            print("✓ Dependencias instaladas correctamente")
        except subprocess.CalledProcessError as e:
            print(f"✗ ERROR al instalar dependencias: {e}")
            sys.exit(1)
    else:
        print(f"⚠ No se encontró {requirements_file.name}")
        print(f"→ Creando archivo {requirements_file.name} vacío...")
        requirements_file.write_text("# Dependencias Python para APP FINANZAS\n# Agregar librerías necesarias aquí\n")
        print(f"✓ Archivo {requirements_file.name} creado")


def setup_env_files(project_root):
    """Configura archivos de entorno (.env.example)"""
    print_step(4, "Configurando archivos de entorno...")
    
    env_example_file = project_root / ".env.example"
    
    if not env_example_file.exists():
        print(f"→ Creando {env_example_file.name}...")
        env_template = """# Plantilla de Variables de Entorno para APP FINANZAS
# Copiar este archivo a .env y configurar los valores reales

# API Keys y Tokens
# API_KEY=tu_clave_api_aqui
# API_SECRET=tu_secreto_aqui

# Configuración del Webhook
# WEBHOOK_URL=https://ejemplo.com/webhook/...

# Configuración de Base de Datos (si aplica)
# DB_HOST=localhost
# DB_PORT=5432
# DB_NAME=finanzas
# DB_USER=usuario
# DB_PASSWORD=contraseña

# Otros
# DEBUG=True
"""
        env_example_file.write_text(env_template)
        print(f"✓ Archivo {env_example_file.name} creado")
    else:
        print(f"✓ Archivo {env_example_file.name} ya existe")
    
    env_file = project_root / ".env"
    if not env_file.exists():
        print(f"\n⚠ IMPORTANTE: Crea un archivo .env basado en .env.example")
        print(f"   y configura tus variables de entorno reales")


def print_activation_instructions(venv_path):
    """Muestra instrucciones de activación del entorno virtual"""
    print_step(5, "Verificación y reporte final")
    
    print("\n✓ Entorno virtual configurado exitosamente\n")
    print(f"📁 Ubicación: {venv_path}")
    
    venv_python = get_venv_python(venv_path)
    print(f"🐍 Python: {venv_python}")
    
    print("\n" + "─" * 70)
    print("INSTRUCCIONES DE USO:")
    print("─" * 70)
    
    if sys.platform == "win32":
        print("\n🪟 Windows - CMD:")
        print(f"   {venv_path}\\Scripts\\activate.bat")
        print("\n🪟 Windows - PowerShell:")
        print(f"   {venv_path}\\Scripts\\Activate.ps1")
        print("\n   Nota: En PowerShell puede ser necesario ejecutar primero:")
        print("   Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser")
    else:
        print(f"\n🐧 Unix/Mac:")
        print(f"   source {venv_path}/bin/activate")
    
    print("\n💡 Para instalar nuevas dependencias:")
    print("   1. Activa el entorno virtual (ver arriba)")
    print("   2. Ejecuta: pip install nombre-del-paquete")
    print("   3. Actualiza requirements.txt: pip freeze > requirements.txt")
    
    print("\n" + "─" * 70)


def main():
    """Función principal"""
    print_header("CONFIGURACIÓN DE ENTORNO VIRTUAL - APP FINANZAS")
    
    # Paso 1: Verificar Python
    python_version = check_python_version()
    
    # Obtener raíz del proyecto
    project_root = get_project_root()
    print(f"\n📂 Directorio del proyecto: {project_root}")
    
    # Paso 2: Crear entorno virtual
    venv_path = create_virtual_environment(project_root)
    
    # Obtener Python del venv
    venv_python = get_venv_python(venv_path)
    
    # Paso 3: Instalar dependencias
    install_dependencies(venv_python, project_root)
    
    # Paso 4: Configurar archivos .env
    setup_env_files(project_root)
    
    # Paso 5: Mostrar instrucciones
    print_activation_instructions(venv_path)
    
    print("\n" + "=" * 70)
    print("  ✅ CONFIGURACIÓN COMPLETADA")
    print("=" * 70 + "\n")


if __name__ == "__main__":
    main()
