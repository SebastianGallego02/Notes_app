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
    Write-Host "Iniciando base de datos MySQL..." -ForegroundColor Green
    Set-Location backend-app-notes
    docker-compose up -d mysql
    Start-Sleep -Seconds 15
    Write-Host "Esperando a que MySQL esté listo..." -ForegroundColor Yellow
    Set-Location ..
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
    Write-Host "`nDeteniendo servicios..." -ForegroundColor Yellow
    Set-Location backend-app-notes
    docker-compose down
    Set-Location ..
    Stop-Process -Name "node" -ErrorAction SilentlyContinue
    Write-Host "Servicios detenidos" -ForegroundColor Green
}

# Función principal
function Main {
    Check-Dependencies
    Start-Database
    Setup-Prisma
    Start-Backend
    Start-Frontend

    Write-Host "`n========================================" -ForegroundColor Green
    Write-Host "Aplicación iniciada exitosamente!" -ForegroundColor Green
    Write-Host "========================================" -ForegroundColor Green
    Write-Host "Base de datos MySQL en Docker (puerto 3310)" -ForegroundColor Cyan
    Write-Host "Backend en http://localhost:3000" -ForegroundColor Cyan
    Write-Host "Frontend en http://localhost:3001" -ForegroundColor Cyan
    Write-Host "`nPresiona Ctrl+C para detener todos los servicios" -ForegroundColor Yellow
}

# Configurar manejo de interrupción
trap { Stop-Services }

# Ejecutar script
Main
