import subprocess
import os
import webbrowser
import time
import threading

def open_browser():
    """Wait for server to start and then open browser."""
    time.sleep(5)  # Increased delay to ensure Vite is ready
    print("Abriendo el dashboard en su navegador...")
    webbrowser.open("http://127.0.0.1:5173/")

def run_dashboard():
    print("--- Iniciando Dashboard Financiero Agencia IA ---")
    try:
        # Get the project root directory
        root_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
        
        # Check if node_modules exists
        if not os.path.exists(os.path.join(root_dir, 'node_modules')):
            print("Instalando dependencias (esto puede tardar un poco la primera vez)...")
            subprocess.run(['npm', 'install'], cwd=root_dir, check=True, shell=True)
        
        # Start browser opening thread
        threading.Thread(target=open_browser, daemon=True).start()
        
        print("Lanzando servidor de desarrollo (Vite)...")
        print("Mantenga esta ventana abierta para que el dashboard funcione.")
        
        # Running npm run dev
        # Use shell=True for Windows compatibility
        subprocess.run(['npm', 'run', 'dev'], cwd=root_dir, shell=True)
        
    except FileNotFoundError:
        print("Error: No se encontró Node.js o npm. Por favor instálalos para continuar.")
    except KeyboardInterrupt:
        print("\nServidor detenido por el usuario.")
    except Exception as e:
        print(f"Ocurrió un error inesperado: {e}")

if __name__ == "__main__":
    run_dashboard()
