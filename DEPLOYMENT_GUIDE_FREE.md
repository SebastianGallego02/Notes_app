# 🚀 Guía de Despliegue 100% GRATIS - Vercel + Render

## 📋 Arquitectura de Despliegue (TODO GRATIS)

- **Frontend (React)**: Vercel ✅ GRATIS
- **Backend (NestJS)**: Render ✅ GRATIS
- **Base de Datos**: PostgreSQL en Render ✅ GRATIS

## 🎯 Opción 1: Vercel + Render (Recomendado - TODO GRATIS)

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

3. **Agregar Base de Datos PostgreSQL (GRATIS):**
   - En Render, click en "New" → "PostgreSQL"
   - **Name**: `notes-db`
   - **Database**: `notes`
   - **User**: `notes_user`
   - **Plan**: `Free` ✅
   - Render te dará la `DATABASE_URL` automáticamente

4. **Configurar Variables de Entorno en Render:**
   - `DATABASE_URL`: (Se genera automáticamente cuando agregas PostgreSQL)
   - `JWT_SECRET`: Genera uno seguro (ej: `openssl rand -base64 32`)
   - `FRONTEND_URL`: URL de tu frontend en Vercel (ej: `https://tu-app.vercel.app`)
   - `NODE_ENV`: `production`
   - `PORT`: `10000` (Render usa este puerto)

5. **Ejecutar Migraciones:**
   ```bash
   # En Render, en la pestaña "Shell", ejecuta:
   npx prisma migrate deploy
   ```

6. **¡Listo!** Render despliega automáticamente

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

### **PostgreSQL en Render:**
- ✅ **Gratis para siempre**
- ✅ 90 días de retención de backups
- ✅ 1GB de almacenamiento (suficiente para desarrollo)

## 🔧 Configuración Necesaria

### **1. Actualizar URLs en Frontend:**

Crea un archivo `.env.production` en `frontend-app-notes`:
```env
VITE_API_URL=https://tu-backend.onrender.com
```

### **2. Actualizar CORS en Backend:**

Ya está configurado en `main.ts` para usar `FRONTEND_URL` en producción.

### **3. Crear Endpoint de Health Check:**

Crea `backend-app-notes/src/health/health.controller.ts`:
```typescript
import { Controller, Get } from '@nestjs/common';

@Controller('health')
export class HealthController {
  @Get()
  check() {
    return { status: 'ok', timestamp: new Date().toISOString() };
  }
}
```

## 📝 Pasos Rápidos

### **1. Frontend en Vercel:**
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

### **2. Backend en Render:**
```bash
# 1. Ve a render.com
# 2. New → Web Service
# 3. Conecta GitHub repo
# 4. Configura:
#    - Root Directory: backend-app-notes
#    - Build Command: npm install && npm run build
#    - Start Command: npm run start:prod
#    - Plan: Free
# 5. New → PostgreSQL (Free)
# 6. Agrega variables de entorno
# 7. Deploy!
```

## 🔗 URLs Finales

- **Frontend**: `https://tu-app.vercel.app`
- **Backend**: `https://tu-backend.onrender.com`

## 💰 Costos

- **Vercel**: $0 (100% gratis)
- **Render**: $0 (100% gratis)
- **PostgreSQL**: $0 (100% gratis)

## 🎯 Alternativa: Vercel + Supabase (También 100% GRATIS)

Si prefieres una base de datos más robusta:

- **Frontend**: Vercel (gratis)
- **Backend**: Render (gratis)
- **Base de Datos**: Supabase (PostgreSQL gratis, más generoso que Render)

### **Supabase (Base de Datos):**
- ✅ **Gratis para siempre**
- ✅ 500MB de base de datos
- ✅ 2GB de almacenamiento
- ✅ Sin límite de tiempo de inactividad
- ✅ Mejor para producción

## 🚀 Recomendación Final

**Usa Vercel + Render** porque:
- ✅ TODO es 100% gratis
- ✅ Fácil configuración
- ✅ Deploy automático desde GitHub
- ✅ Suficiente para desarrollo y proyectos pequeños
- ✅ Puedes actualizar a planes pagos cuando crezcas

¿Quieres que te ayude a configurar algo específico?
