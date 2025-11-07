# 🚀 Guía para Ejecutar el Proyecto Localmente

## 📋 Opciones para Ejecutar Localmente

### **Opción 1: Script Automático (Recomendado) ⚡**

Usa el script `start-app.ps1` que hace todo automáticamente:

```powershell
# Desde la raíz del proyecto
.\start-app.ps1
```

**Este script:**
- ✅ Verifica dependencias (Node, npm, Docker)
- ✅ Inicia MySQL en Docker
- ✅ Configura Prisma
- ✅ Inicia el backend
- ✅ Inicia el frontend

**Requisitos:**
- Docker Desktop instalado y corriendo
- Node.js v20.11.0
- npm instalado

### **Opción 2: Manual (Paso a Paso) 🔧**

Si prefieres hacerlo manualmente:

#### **1. Iniciar Base de Datos MySQL:**

```powershell
# Terminal 1 - Base de datos
cd backend-app-notes
docker-compose up -d mysql
```

Espera ~15 segundos a que MySQL esté listo.

#### **2. Configurar Prisma:**

```powershell
# Terminal 1 - Backend
cd backend-app-notes
npm install
npx prisma generate
npx prisma migrate dev
```

#### **3. Iniciar Backend:**

```powershell
# Terminal 1 - Backend
cd backend-app-notes
npm run start:dev
```

El backend estará en: `http://localhost:3000`

#### **4. Iniciar Frontend:**

```powershell
# Terminal 2 - Frontend
cd frontend-app-notes
npm install
npm run dev
```

El frontend estará en: `http://localhost:3001`

### **Opción 3: Sin Docker (MySQL Local) 💻**

Si tienes MySQL instalado localmente:

#### **1. Configurar MySQL Local:**

Asegúrate de tener MySQL corriendo en el puerto 3310 con:
- **Host**: `localhost`
- **Port**: `3310`
- **Username**: `gaselo`
- **Password**: `root`
- **Database**: `notes`

#### **2. Configurar Prisma:**

```powershell
cd backend-app-notes
npm install
npx prisma generate
npx prisma migrate dev
```

#### **3. Iniciar Backend:**

```powershell
cd backend-app-notes
npm run start:dev
```

#### **4. Iniciar Frontend:**

```powershell
cd frontend-app-notes
npm install
npm run dev
```

## 🔧 Configuración de Base de Datos

### **MySQL en Docker (Recomendado):**

El `docker-compose.yml` está configurado con:
- **Puerto**: `3310`
- **Usuario**: `gaselo`
- **Contraseña**: `root`
- **Base de datos**: `notes`

### **Verificar que MySQL está corriendo:**

```powershell
docker ps
```

Deberías ver un contenedor de MySQL corriendo.

### **Conectarse a MySQL:**

```powershell
docker exec -it backend-app-notes-mysql-1 mysql -u gaselo -proot notes
```

## 🚨 Solución de Problemas

### **Error: Docker no está corriendo**

```powershell
# Inicia Docker Desktop
# Espera a que esté completamente iniciado
# Luego ejecuta el script nuevamente
```

### **Error: Puerto 3310 ya está en uso**

```powershell
# Opción 1: Detener el contenedor existente
docker-compose down

# Opción 2: Cambiar el puerto en docker-compose.yml
# Cambia "3310:3306" a otro puerto, ej: "3311:3306"
```

### **Error: No se puede conectar a la base de datos**

1. **Verifica que MySQL esté corriendo:**
   ```powershell
   docker ps
   ```

2. **Verifica los logs:**
   ```powershell
   docker-compose logs mysql
   ```

3. **Reinicia el contenedor:**
   ```powershell
   docker-compose restart mysql
   ```

### **Error: Prisma no puede conectarse**

1. **Verifica la URL de conexión:**
   ```powershell
   # En backend-app-notes, verifica el .env
   # Debería tener: DATABASE_URL="mysql://gaselo:root@localhost:3310/notes"
   ```

2. **Regenera Prisma Client:**
   ```powershell
   cd backend-app-notes
   npx prisma generate
   ```

## 📝 URLs Locales

- **Frontend**: `http://localhost:3001`
- **Backend**: `http://localhost:3000`
- **API**: `http://localhost:3000/api/v1`
- **MySQL**: `localhost:3310`

## 🛑 Detener los Servicios

### **Con el Script:**

Presiona `Ctrl+C` en la terminal donde ejecutaste el script.

### **Manualmente:**

```powershell
# Detener Docker
cd backend-app-notes
docker-compose down

# Detener procesos Node
# Presiona Ctrl+C en cada terminal donde están corriendo
```

## ✅ Verificación Rápida

1. **MySQL corriendo:**
   ```powershell
   docker ps | findstr mysql
   ```

2. **Backend corriendo:**
   ```powershell
   # Abre: http://localhost:3000/api/v1/health
   # Deberías ver: {"status":"ok",...}
   ```

3. **Frontend corriendo:**
   ```powershell
   # Abre: http://localhost:3001
   # Deberías ver la aplicación
   ```

## 🎯 Recomendación

**Usa el script `start-app.ps1`** porque:
- ✅ Automatiza todo el proceso
- ✅ Maneja errores
- ✅ Configura todo correctamente
- ✅ Más rápido y fácil

¿Necesitas ayuda con algún paso específico?
