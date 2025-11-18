#!/usr/bin/env python3
"""
Start Multi-Agent Insurance Copilot System
Starts backend with multi-agent system and frontend
"""

import subprocess
import sys
import os
import time
import signal

# Colors for output
class Colors:
    HEADER = '\033[95m'
    OKBLUE = '\033[94m'
    OKCYAN = '\033[96m'
    OKGREEN = '\033[92m'
    WARNING = '\033[93m'
    FAIL = '\033[91m'
    ENDC = '\033[0m'
    BOLD = '\033[1m'

def print_header(text):
    print(f"\n{Colors.HEADER}{Colors.BOLD}{'='*60}{Colors.ENDC}")
    print(f"{Colors.HEADER}{Colors.BOLD}{text.center(60)}{Colors.ENDC}")
    print(f"{Colors.HEADER}{Colors.BOLD}{'='*60}{Colors.ENDC}\n")

def print_success(text):
    print(f"{Colors.OKGREEN}✓ {text}{Colors.ENDC}")

def print_info(text):
    print(f"{Colors.OKCYAN}ℹ {text}{Colors.ENDC}")

def print_error(text):
    print(f"{Colors.FAIL}✗ {text}{Colors.ENDC}")

def check_port(port):
    """Check if port is in use"""
    import socket
    sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
    result = sock.connect_ex(('127.0.0.1', port))
    sock.close()
    return result == 0

def kill_port(port):
    """Kill process on port"""
    try:
        subprocess.run(f"lsof -ti:{port} | xargs kill -9", shell=True, stderr=subprocess.DEVNULL)
        time.sleep(1)
    except:
        pass

# Store process IDs
processes = []

def cleanup():
    """Cleanup all processes"""
    print_info("Stopping all services...")
    for proc in processes:
        try:
            proc.terminate()
            proc.wait(timeout=5)
        except:
            try:
                proc.kill()
            except:
                pass
    print_success("All services stopped")

def signal_handler(sig, frame):
    """Handle Ctrl+C"""
    print("\n")
    cleanup()
    sys.exit(0)

# Register signal handler
signal.signal(signal.SIGINT, signal_handler)

def main():
    print_header("Multi-Agent Insurance Copilot")
    
    # Check Python version
    if sys.version_info < (3, 9):
        print_error("Python 3.9 or higher required")
        sys.exit(1)
    
    print_success(f"Python {sys.version.split()[0]}")
    
    # Check if .env exists
    if not os.path.exists('.env'):
        print_error(".env file not found")
        print_info("Copy .env.example to .env and add your GEMINI_API_KEY")
        sys.exit(1)
    
    # Check GEMINI_API_KEY
    from dotenv import load_dotenv
    load_dotenv()
    if not os.getenv("GEMINI_API_KEY"):
        print_error("GEMINI_API_KEY not set in .env")
        sys.exit(1)
    
    print_success("Environment configured")
    
    # Check and kill ports if needed
    print_info("Checking ports...")
    
    if check_port(5000):
        print_info("Port 5000 in use, killing process...")
        kill_port(5000)
    
    if check_port(3000):
        print_info("Port 3000 in use, killing process...")
        kill_port(3000)
    
    print_success("Ports available")
    
    # Start backend
    print_header("Starting Backend (Multi-Agent System)")
    print_info("Starting on port 5000...")
    
    backend_process = subprocess.Popen(
        [sys.executable, "backend/multi_agent_main.py"],
        stdout=subprocess.PIPE,
        stderr=subprocess.STDOUT,
        universal_newlines=True,
        bufsize=1
    )
    processes.append(backend_process)
    
    # Wait for backend to start
    time.sleep(3)
    
    if backend_process.poll() is not None:
        print_error("Backend failed to start")
        print_info("Check backend logs for errors")
        sys.exit(1)
    
    print_success("Backend started on http://localhost:5000")
    print_info("API Docs: http://localhost:5000/docs")
    
    # Start frontend
    print_header("Starting Frontend")
    print_info("Starting on port 3000...")
    
    frontend_process = subprocess.Popen(
        ["npm", "run", "dev"],
        stdout=subprocess.PIPE,
        stderr=subprocess.STDOUT,
        universal_newlines=True,
        bufsize=1
    )
    processes.append(frontend_process)
    
    # Wait for frontend to start
    time.sleep(5)
    
    if frontend_process.poll() is not None:
        print_error("Frontend failed to start")
        cleanup()
        sys.exit(1)
    
    print_success("Frontend started on http://localhost:3000")
    
    # Print summary
    print_header("All Services Running!")
    print(f"{Colors.OKGREEN}✓ Backend (Multi-Agent):  http://localhost:5000{Colors.ENDC}")
    print(f"{Colors.OKGREEN}✓ Frontend:               http://localhost:3000{Colors.ENDC}")
    print(f"{Colors.OKGREEN}✓ API Docs:               http://localhost:5000/docs{Colors.ENDC}")
    print()
    print(f"{Colors.OKCYAN}Agents Available:{Colors.ENDC}")
    print(f"  • Root Agent - Main orchestrator, LIC expert")
    print(f"  • Policy Agent - Policy documents, comparisons")
    print(f"  • Leads Agent - Lead management, AI scoring")
    print(f"  • Customer Agent - Customer management, retention")
    print(f"  • Text Analysis Agent - Message drafting, compliance")
    print()
    print(f"{Colors.WARNING}ℹ Press Ctrl+C to stop all services{Colors.ENDC}\n")
    
    # Keep running and show logs
    try:
        while True:
            time.sleep(1)
            
            # Check if processes are still running
            if backend_process.poll() is not None:
                print_error("Backend stopped unexpectedly")
                cleanup()
                sys.exit(1)
            
            if frontend_process.poll() is not None:
                print_error("Frontend stopped unexpectedly")
                cleanup()
                sys.exit(1)
    
    except KeyboardInterrupt:
        pass

if __name__ == "__main__":
    main()
