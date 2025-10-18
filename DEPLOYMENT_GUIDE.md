# Guía de Despliegue - ML Student Success Predictor

## 🚀 Despliegue Rápido

### Opción 1: Netlify (Recomendado - Más Fácil)

#### Paso 1: Preparar el repositorio
```bash
# En tu máquina local
cd ml-student-success-predictor
git init
git add .
git commit -m "Initial commit: ML Student Success Predictor"
git branch -M main
git remote add origin https://github.com/tu-usuario/ml-student-success-predictor.git
git push -u origin main
```

#### Paso 2: Conectar con Netlify
1. Ir a [https://netlify.com](https://netlify.com)
2. Hacer clic en **"New site from Git"**
3. Autorizar GitHub y seleccionar el repositorio
4. Configurar:
   - **Build command**: `pnpm install && pnpm build`
   - **Publish directory**: `dist/public`
   - **Node version**: 18 o superior
5. Hacer clic en **"Deploy site"**
6. ¡Listo! Tu sitio estará en vivo en minutos

#### Paso 3: Configuración Personalizada (Opcional)
- Agregar dominio personalizado
- Configurar HTTPS (automático)
- Agregar variables de entorno si es necesario

---

### Opción 2: GitHub Pages

#### Paso 1: Crear repositorio
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/tu-usuario/ml-student-success-predictor.git
git push -u origin main
```

#### Paso 2: Configurar GitHub Pages
1. Ir a **Settings** → **Pages**
2. Seleccionar **Deploy from a branch**
3. Seleccionar rama: **main**
4. Seleccionar carpeta: **/(root)** o **/docs**
5. Guardar cambios

#### Paso 3: Actualizar vite.config.ts
```typescript
export default defineConfig({
  base: '/ml-student-success-predictor/', // Reemplazar con tu repo name
  plugins: [react()],
});
```

---

### Opción 3: Vercel

#### Paso 1: Conectar repositorio
1. Ir a [https://vercel.com](https://vercel.com)
2. Hacer clic en **"New Project"**
3. Importar repositorio de GitHub
4. Vercel detectará automáticamente que es un proyecto Vite

#### Paso 2: Configurar
- **Framework**: Vite
- **Build Command**: `pnpm build`
- **Output Directory**: `dist/public`

#### Paso 3: Desplegar
Vercel desplegará automáticamente con cada push a main

---

## 📋 Checklist Previo al Despliegue

- [ ] Código compilado correctamente (`pnpm build`)
- [ ] Sin errores de TypeScript (`pnpm type-check`)
- [ ] Todas las imágenes están en `client/public/images/`
- [ ] README.md actualizado
- [ ] .gitignore configurado correctamente
- [ ] No hay secretos en el código
- [ ] Responsive design probado en móvil
- [ ] Enlaces internos funcionan correctamente

---

## 🔧 Troubleshooting

### Error: "Build failed"
```bash
# Solución
rm -rf node_modules pnpm-lock.yaml
pnpm install
pnpm build
```

### Error: "Imágenes no se cargan"
- Verificar que estén en `client/public/images/`
- Usar rutas absolutas: `/images/nombre.png`
- Limpiar caché del navegador

### Error: "Estilos no se aplican"
```bash
# Limpiar y reconstruir
pnpm build --force
```

### Error: "Puerto ya en uso"
```bash
# Cambiar puerto
pnpm dev -- --port 3001
```

---

## 📊 Variables de Entorno

Si necesitas agregar variables de entorno:

1. Crear archivo `.env.local`
```
VITE_API_URL=https://api.ejemplo.com
VITE_API_KEY=tu_clave_aqui
```

2. Usar en código:
```typescript
const apiUrl = import.meta.env.VITE_API_URL;
```

3. En Netlify/Vercel: Agregar en Settings → Environment Variables

---

## 🔐 Seguridad

- ✅ Nunca commitear `.env` con secretos
- ✅ Usar variables de entorno para datos sensibles
- ✅ Habilitar HTTPS (automático en Netlify/Vercel)
- ✅ Revisar permisos de repositorio
- ✅ Mantener dependencias actualizadas

---

## 📈 Monitoreo Post-Despliegue

### Netlify
- Analytics en el dashboard
- Logs de despliegue
- Alertas de errores

### Vercel
- Real-time analytics
- Performance monitoring
- Error tracking

### Google Analytics (Opcional)
Agregar a `client/src/main.tsx`:
```typescript
import { useEffect } from 'react';

useEffect(() => {
  // Cargar Google Analytics
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
}, []);
```

---

## 🎯 Próximos Pasos

1. **Monitorear métricas** de tráfico y rendimiento
2. **Recopilar feedback** de usuarios
3. **Iterar y mejorar** basado en datos
4. **Escalar** a otros programas académicos
5. **Integrar** con plataformas educativas

---

## 📞 Soporte

Para problemas:
1. Revisar logs de despliegue
2. Consultar documentación oficial
3. Contactar al autor: Ariel Carvajal Olaya

---

**Última actualización:** Octubre 2025
