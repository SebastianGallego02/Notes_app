# 🚀 Guía de Despliegue 100% GRATIS - Vercel + Render + PlanetScale (MySQL)

## 📋 Arquitectura de Despliegue (TODO GRATIS)

- **Frontend (React)**: Vercel ✅ GRATIS
- **Backend (NestJS)**: Render ✅ GRATIS
- **Base de Datos**: PlanetScale (MySQL) ✅ GRATIS

## 🎯 Opción Recomendada: Vercel + Render + PlanetScale (TODO GRATIS)

### **Frontend en Vercel (GRATIS):**

1. **Preparar el Frontend:**
   ```bash
   cd frontend-app-notes
   npm run build
   ```

2. **Desplegar en Vercel:**
   - Ve a [vercel.com](https://vercel.com)
   - Crea cuenta gratis (con GitHub)
   - Click en "New Project"
   - Conecta tu repositorio de GitHub
   - Configuración:
     - **Framework Preset**: Vite
     - **Root Directory**: `frontend-app-notes`
     - **Build Command**: `npm run build`
     - **Output Directory**: `dist`
     - **Install Command**: `npm install`

3. **Variables de Entorno en Vercel:**
   - `VITE_API_URL`: URL de tu backend en Render (ej: `https://tu-backend.onrender.com`)

4. **¡Listo!** Vercel despliega automáticamente en cada push a GitHub

### **Base de Datos MySQL en PlanetScale (GRATIS):**

1. **Crear Base de Datos en PlanetScale:**
   - Ve a [planetscale.com](https://planetscale.com)
   - Crea cuenta gratis (con GitHub)
   - Click en "Create database"
   - **Name**: `notes-db`
   - **Region**: Elige la más cercana
   - **Plan**: `Free` ✅
   - Click en "Create database"

2. **Obtener Connection String:**
   - En PlanetScale, ve a tu base de datos
   - Click en "Connect"
   - Selecciona "Prisma"
   - Copia la `DATABASE_URL` que te da
   - Formato: `mysql://user:password@host:port/database?sslaccept=strict`

3. **¡Listo!** PlanetScale te da MySQL gratis con:
   - ✅ 1 base de datos
   - ✅ 1GB de almacenamiento
   - ✅ 1 billion row reads/mes
   - ✅ Sin límite de tiempo

### **Backend en Render (GRATIS):**

1. **Preparar el Backend:**
   ```bash
   cd backend-app-notes
   ```

2. **Desplegar en Render:**
   - Ve a [render.com](https://render.com)
   - Crea cuenta gratis (con GitHub)
   - Click en "New" → "Web Service"
   - Conecta tu repositorio de GitHub
   - Configuración:
     - **Name**: `backend-app-notes`
     - **Environment**: `Node`
     - **Build Command**: `npm install && npm run build`
     - **Start Command**: `npm run start:prod`
     - **Plan**: `Free` ✅
     - **Root Directory**: `backend-app-notes`

3. **Configurar Variables de Entorno en Render:**
   - `DATABASE_URL`: La URL de PlanetScale que copiaste
   - `DB_HOST`: (Opcional, se extrae de DATABASE_URL)
   - `DB_PORT`: (Opcional, se extrae de DATABASE_URL)
   - `DB_USERNAME`: (Opcional, se extrae de DATABASE_URL)
   - `DB_PASSWORD`: (Opcional, se extrae de DATABASE_URL)
   - `DB_DATABASE`: `notes` (o el nombre que usaste en PlanetScale)
   - `JWT_SECRET`: Genera uno seguro (ej: `openssl rand -base64 32`)
   - `FRONTEND_URL`: URL de tu frontend en Vercel (ej: `https://tu-app.vercel.app`)
   - `NODE_ENV`: `production`
   - `PORT`: `10000` (Render usa este puerto)

4. **Ejecutar Migraciones:**
   ```bash
   # En Render, en la pestaña "Shell", ejecuta:
   npx prisma migrate deploy
   ```

5. **¡Listo!** Render despliega automáticamente

## ⚠️ Limitaciones del Plan Gratis

### **Render (Backend):**
- ✅ **Gratis para siempre**
- ⚠️ Se "duerme" después de 15 minutos de inactividad
- ⚠️ Primera petición después de dormir tarda ~30 segundos
- ✅ Perfecto para desarrollo y proyectos pequeños

### **Vercel (Frontend):**
- ✅ **Gratis para siempre**
- ✅ Sin limitaciones importantes
- ✅ CDN global incluido
- ✅ Deploy automático

### **PlanetScale (MySQL):**
- ✅ **Gratis para siempre**
- ✅ 1 base de datos
- ✅ 1GB de almacenamiento
- ✅ 1 billion row reads/mes
- ✅ Sin límite de tiempo de inactividad
- ✅ Mejor que PostgreSQL en Render para MySQL

## 🔧 Configuración Necesaria

### **1. Actualizar URLs en Frontend:**

Crea un archivo `.env.production` en `frontend-app-notes`:
```env
VITE_API_URL=https://tu-backend.onrender.com
```

### **2. Actualizar CORS en Backend:**

Ya está configurado en `main.ts` para usar `FRONTEND_URL` en producción.

### **3. Configurar TypeORM para Producción:**

Ya está actualizado en `app.module.ts` para usar variables de entorno.

## 📝 Pasos Rápidos

### **1. Base de Datos MySQL en PlanetScale:**
```bash
# 1. Ve a planetscale.com
# 2. Crea cuenta gratis
# 3. Create database → Name: notes-db → Free plan
# 4. Connect → Prisma → Copia DATABASE_URL
```

### **2. Frontend en Vercel:**
```bash
# 1. Push a GitHub
git add .
git commit -m "Ready for Vercel deployment"
git push

# 2. Ve a vercel.com
# 3. New Project → Import from GitHub
# 4. Selecciona tu repo
# 5. Configura:
#    - Root Directory: frontend-app-notes
#    - Build Command: npm run build
#    - Output Directory: dist
# 6. Agrega variable: VITE_API_URL
```

### **3. Backend en Render:**
```bash
# 1. Ve a render.com
# 2. New → Web Service
# 3. Conecta GitHub repo
# 4. Configura:
#    - Root Directory: backend-app-notes
#    - Build Command: npm install && npm run build
#    - Start Command: npm run start:prod
#    - Plan: Free
# 5. Agrega variables de entorno:
#    - DATABASE_URL: (de PlanetScale)
#    - JWT_SECRET: (genera uno)
#    - FRONTEND_URL: (de Vercel)
#    - NODE_ENV: production
#    - PORT: 10000
# 6. Deploy!
```

## 🔗 URLs Finales

- **Frontend**: `https://tu-app.vercel.app`
- **Backend**: `https://tu-backend.onrender.com`
- **Base de Datos**: MySQL en PlanetScale

## 💰 Costos

- **Vercel**: $0 (100% gratis)
- **Render**: $0 (100% gratis)
- **PlanetScale**: $0 (100% gratis)

## 🎯 Ventajas de PlanetScale (MySQL)

- ✅ **MySQL nativo** (compatible con tu código actual)
- ✅ **Sin límite de tiempo** (no se duerme)
- ✅ **Mejor rendimiento** que PostgreSQL en Render
- ✅ **Branching** (puedes crear branches de la base de datos)
- ✅ **1GB gratis** (suficiente para desarrollo)
- ✅ **Sin límite de conexiones**

## 🚀 Recomendación Final

**Usa Vercel + Render + PlanetScale** porque:
- ✅ TODO es 100% gratis
- ✅ MySQL nativo (compatible con tu código)
- ✅ Fácil configuración
- ✅ Deploy automático desde GitHub
- ✅ Sin límite de tiempo en la base de datos
- ✅ Mejor para producción que PostgreSQL en Render

¿Quieres que te ayude a configurar algo específico?
