#!/bin/bash

set -e

# Colores
GREEN='\033[0;32m'
RED='\033[0;31m'
NC='\033[0m'

# Verificar dependencias
check_dependencies() {
    for cmd in node npm docker docker-compose; do
        if ! command -v "$cmd" >/dev/null 2>&1; then
            echo "${RED}Error: $cmd no está instalado${NC}"
            exit 1
        fi
    done
}

# Configurar base de datos en Docker
start_database() {
    echo "Iniciando base de datos..."
    docker-compose up -d postgres
    sleep 10  # Esperar que la base de datos esté lista
}

# Configurar Prisma
setup_prisma() {
    cd backend-app-notes
    npm install
    npx prisma generate
    npx prisma migrate dev
    cd ..
}

# Iniciar backend
start_backend() {
    cd backend-app-notes
    npm install
    npm run start:dev &
    BACKEND_PID=$!
    cd ..
}

# Iniciar frontend
start_frontend() {
    cd frontend-app-notes
    npm install
    npm start &
    FRONTEND_PID=$!
    cd ..
}

# Detener todos los servicios
stop_services() {
    docker-compose down
    pkill -f "npm run start:dev"
    pkill -f "npm start"
}

# Función principal
main() {
    check_dependencies
    start_database
    setup_prisma
    start_backend
    start_frontend

    echo "${GREEN}Aplicación iniciada exitosamente${NC}"
    echo "Base de datos en Docker"
    echo "Backend en http://localhost:3000"
    echo "Frontend en http://localhost:3001"

    # Esperar a que terminen los procesos
    wait
}

# Manejar señales de interrupción
trap stop_services SIGINT SIGTERM

# Ejecutar función principal
main
