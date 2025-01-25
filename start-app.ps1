# Iniciar script de aplicación para Windows

# Verificar dependencias
function Check-Dependencies {
    $dependencies = @("node", "npm", "docker")
    foreach ($dep in $dependencies) {
        if (!(Get-Command $dep -ErrorAction SilentlyContinue)) {
            Write-Host "Error: $dep no está instalado" -ForegroundColor Red
            exit 1
        }
    }
}

# Iniciar base de datos
function Start-Database {
    Write-Host "Iniciando base de datos..." -ForegroundColor Green
    docker-compose up -d postgres
    Start-Sleep -Seconds 10
}

# Configurar Prisma
function Setup-Prisma {
    Set-Location backend-app-notes
    npm install
    npx prisma generate
    npx prisma migrate dev
    Set-Location ..
}

# Iniciar backend
function Start-Backend {
    Set-Location backend-app-notes
    Start-Process npm -ArgumentList "run", "start:dev" -PassThru
    Set-Location ..
}

# Iniciar frontend
function Start-Frontend {
    Set-Location frontend-app-notes
    Start-Process npm -ArgumentList "start" -PassThru
    Set-Location ..
}

# Detener servicios
function Stop-Services {
    docker-compose down
    Stop-Process -Name "node" -ErrorAction SilentlyContinue
}

# Función principal
function Main {
    Check-Dependencies
    Start-Database
    Setup-Prisma
    Start-Backend
    Start-Frontend

    Write-Host "Aplicación iniciada exitosamente" -ForegroundColor Green
    Write-Host "Base de datos en Docker"
    Write-Host "Backend en http://localhost:3000"
    Write-Host "Frontend en http://localhost:3001"
}

# Configurar manejo de interrupción
trap { Stop-Services }

# Ejecutar script
Main
