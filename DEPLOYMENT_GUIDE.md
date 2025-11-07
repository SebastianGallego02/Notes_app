# 🚀 Guía de Despliegue - Netlify + Railway

## 📋 Arquitectura de Despliegue

- **Frontend (React)**: Netlify
- **Backend (NestJS)**: Railway o Render
- **Base de Datos**: PostgreSQL (incluido en Railway/Render)

## 🎯 Opción 1: Netlify + Railway (Recomendado)

### **Frontend en Netlify:**

1. **Preparar el Frontend:**
   ```bash
   cd frontend-app-notes
   npm run build
   ```

2. **Desplegar en Netlify:**
   - Ve a [netlify.com](https://netlify.com)
   - Conecta tu repositorio de GitHub
   - Configuración:
     - **Build command**: `npm run build`
     - **Publish directory**: `dist`
     - **Base directory**: `frontend-app-notes`

3. **Variables de Entorno en Netlify:**
   - `VITE_API_URL`: URL de tu backend en Railway

### **Backend en Railway:**

1. **Preparar el Backend:**
   ```bash
   cd backend-app-notes
   ```

2. **Desplegar en Railway:**
   - Ve a [railway.app](https://railway.app)
   - Crea una nueva cuenta (gratis)
   - Click en "New Project" → "Deploy from GitHub repo"
   - Selecciona tu repositorio y la carpeta `backend-app-notes`

3. **Configurar Variables de Entorno en Railway:**
   - `DATABASE_URL`: Se genera automáticamente cuando agregas PostgreSQL
   - `JWT_SECRET`: Genera uno seguro
   - `PORT`: Railway lo asigna automáticamente
   - `FRONTEND_URL`: URL de tu frontend en Netlify

4. **Agregar Base de Datos PostgreSQL:**
   - En Railway, click en "New" → "Database" → "PostgreSQL"
   - Se creará automáticamente y te dará la `DATABASE_URL`

5. **Ejecutar Migraciones:**
   ```bash
   # En Railway, en la pestaña "Deploy Logs", ejecuta:
   npx prisma migrate deploy
   ```

## 🎯 Opción 2: Netlify + Render (Alternativa)

### **Backend en Render:**

1. **Desplegar en Render:**
   - Ve a [render.com](https://render.com)
   - Crea una nueva cuenta (gratis)
   - Click en "New" → "Web Service"
   - Conecta tu repositorio de GitHub
   - Configuración:
     - **Build Command**: `npm install && npm run build`
     - **Start Command**: `npm run start:prod`
     - **Root Directory**: `backend-app-notes`

2. **Agregar Base de Datos PostgreSQL:**
   - Click en "New" → "PostgreSQL"
   - Render te dará la `DATABASE_URL` automáticamente

## ⚙️ Configuración Necesaria

### **1. Actualizar URLs en Frontend:**

Crea un archivo `.env.production` en `frontend-app-notes`:
```env
VITE_API_URL=https://tu-backend.railway.app
```

### **2. Actualizar CORS en Backend:**

En `backend-app-notes/src/main.ts`, asegúrate de tener:
```typescript
app.enableCors({
  origin: ['https://tu-frontend.netlify.app'],
  credentials: true,
});
```

### **3. Variables de Entorno en Producción:**

**Netlify (Frontend):**
- `VITE_API_URL`: URL de tu backend

**Railway/Render (Backend):**
- `DATABASE_URL`: URL de PostgreSQL
- `JWT_SECRET`: Clave secreta para JWT
- `FRONTEND_URL`: URL de tu frontend
- `NODE_ENV`: `production`

## 📝 Pasos Rápidos

### **Netlify (Frontend):**
1. Push a GitHub
2. Conecta Netlify con tu repo
3. Configura build: `npm run build`
4. Publish: `dist`
5. Agrega variable `VITE_API_URL`

### **Railway (Backend):**
1. Push a GitHub
2. Conecta Railway con tu repo
3. Agrega PostgreSQL database
4. Configura variables de entorno
5. Deploy automático

## 🔗 URLs Finales

- **Frontend**: `https://tu-app.netlify.app`
- **Backend**: `https://tu-backend.railway.app` o `https://tu-backend.onrender.com`

## 💰 Costos

- **Netlify**: Gratis (100GB bandwidth/mes)
- **Railway**: Gratis ($5 crédito/mes)
- **Render**: Gratis (con limitaciones)

## 🎯 Recomendación Final

**Usa Netlify + Railway** porque:
- ✅ Ambos tienen planes gratuitos generosos
- ✅ Railway incluye PostgreSQL gratis
- ✅ Deploy automático desde GitHub
- ✅ Fácil configuración
- ✅ Buen rendimiento

¿Quieres que te ayude a configurar algo específico?
