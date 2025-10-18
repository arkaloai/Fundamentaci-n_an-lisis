# ML Student Success Predictor

## 📊 Descripción General

**ML Student Success Predictor** es una aplicación web profesional que presenta un proyecto de Machine Learning diseñado para predecir la probabilidad de éxito académico de aprendices en su fase inicial de formación.

**Pregunta Problema:**
¿Es posible predecir con precisión la probabilidad de éxito (aprobación vs. no aprobación) de un aprendiz del tecnólogo de Desarrollo de Procesos de Mercadeo en su primera fase del proyecto formativo (análisis situacional), utilizando como predictores sus patrones de interacción registrados por la app de gamificación durante los primeros 15 días de su fundamentación?

**Autor:** Ariel Carvajal Olaya  
**Año:** 2025

---

## 🎯 Características Principales

### 1. **Estructura de Pestañas**
La aplicación está organizada en 5 pestañas principales:

- **Descripción**: Presentación del proyecto, pregunta problema y objetivos
- **Metodología**: Enfoque científico, técnicas y herramientas utilizadas
- **Predictores**: Variables de entrada y su importancia relativa
- **Resultados**: Métricas de desempeño y hallazgos principales
- **Autor**: Información del desarrollador y detalles del proyecto

### 2. **Diseño Responsivo**
- Interfaz adaptable a dispositivos móviles, tablets y escritorio
- Paleta de colores azules y cian (educación y tecnología)
- Componentes visuales profesionales y modernos

### 3. **Visualizaciones de Datos**
- Gráficos de línea para evolución de métricas
- Gráficos de pastel para importancia de predictores
- Gráficos de barras para distribución de resultados
- Tarjetas de métricas clave

### 4. **Contenido Estructurado**
- Explicación clara de la pregunta problema
- Metodología detallada paso a paso
- Variables predictoras bien documentadas
- Resultados y recomendaciones basadas en datos

---

## 🛠️ Stack Tecnológico

### Frontend
- **React 19**: Framework UI moderno
- **TypeScript**: Tipado estático para mayor confiabilidad
- **Tailwind CSS 4**: Estilos utilitarios y responsive
- **shadcn/ui**: Componentes de UI profesionales
- **Recharts**: Visualización de datos interactiva
- **Wouter**: Enrutamiento ligero

### Herramientas
- **Vite**: Bundler rápido y moderno
- **pnpm**: Gestor de paquetes eficiente
- **ESLint**: Linting de código
- **Prettier**: Formateo de código

---

## 📁 Estructura del Proyecto

```
ml-student-success-predictor/
├── client/
│   ├── public/
│   │   └── images/              # Imágenes del proyecto
│   │       ├── j2gzEft4NZU5.png
│   │       ├── KT2YaBYJ8EQV.png
│   │       ├── WAB2F5B7U96P.png
│   │       ├── BgWQ17eOewCd.jpg
│   │       ├── LXQc614byIBX.jpg
│   │       ├── IrMYDMcCLSjd.png
│   │       ├── kQEeP0A9lTVT.jpg
│   │       └── 6MqA66UITpSa.png
│   ├── src/
│   │   ├── components/          # Componentes reutilizables
│   │   ├── pages/
│   │   │   └── Home.tsx         # Página principal con pestañas
│   │   ├── lib/                 # Utilidades
│   │   ├── contexts/            # Contextos de React
│   │   ├── hooks/               # Hooks personalizados
│   │   ├── App.tsx              # Componente raíz
│   │   ├── main.tsx             # Punto de entrada
│   │   └── index.css            # Estilos globales
│   └── package.json
├── README.md                    # Este archivo
├── package.json
├── tsconfig.json
├── vite.config.ts
└── tailwind.config.ts
```

---

## 🚀 Instalación y Despliegue

### Requisitos Previos
- Node.js 18+ 
- pnpm 8+ (o npm/yarn)

### Pasos de Instalación

1. **Descargar el proyecto**
   ```bash
   unzip ml-student-success-predictor.zip
   cd ml-student-success-predictor
   ```

2. **Instalar dependencias**
   ```bash
   pnpm install
   # o
   npm install
   ```

3. **Ejecutar en desarrollo**
   ```bash
   pnpm dev
   # o
   npm run dev
   ```
   La aplicación estará disponible en `http://localhost:5173`

4. **Compilar para producción**
   ```bash
   pnpm build
   # o
   npm run build
   ```

---

## 🌐 Despliegue en Netlify

### Opción 1: Mediante GitHub (Recomendado)

1. **Subir a GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: ML Student Success Predictor"
   git branch -M main
   git remote add origin https://github.com/tu-usuario/ml-student-success-predictor.git
   git push -u origin main
   ```

2. **Conectar con Netlify**
   - Ir a [netlify.com](https://netlify.com)
   - Hacer clic en "New site from Git"
   - Seleccionar GitHub y autorizar
   - Buscar el repositorio `ml-student-success-predictor`
   - Configurar:
     - **Build command**: `pnpm build`
     - **Publish directory**: `dist`
   - Hacer clic en "Deploy site"

### Opción 2: Despliegue Manual

1. **Compilar el proyecto**
   ```bash
   pnpm build
   ```

2. **Subir carpeta `dist` a Netlify**
   - Ir a [netlify.com](https://netlify.com)
   - Arrastrar y soltar la carpeta `dist`
   - Esperar a que se complete el despliegue

---

## 🎨 Paleta de Colores

La paleta de colores está diseñada para reflejar la temática educativa y tecnológica:

| Color | Código | Uso |
|-------|--------|-----|
| Azul Primario | `#2563eb` | Botones, encabezados principales |
| Azul Secundario | `#1e40af` | Hover, énfasis |
| Cian | `#06b6d4` | Acentos, elementos secundarios |
| Verde Teal | `#14b8a6` | Elementos terciarios |
| Gris Claro | `#f3f4f6` | Fondos, tarjetas |
| Blanco | `#ffffff` | Fondo principal |

---

## 📊 Variables Predictoras

El modelo utiliza cuatro variables principales registradas durante los primeros 15 días:

1. **Frecuencia de Uso** (28% importancia)
   - Número de accesos a la plataforma
   - Sesiones completadas
   - Duración promedio de sesiones

2. **Puntajes en Actividades** (35% importancia)
   - Calificaciones en quizzes
   - Ejercicios prácticos
   - Evaluaciones formativas

3. **Tiempo en Tutoriales** (22% importancia)
   - Visualización de videos educativos
   - Tutoriales interactivos
   - Recursos multimedia

4. **Interacción Social** (15% importancia)
   - Participación en foros
   - Colaboración con compañeros
   - Comentarios y retroalimentación

---

## 📈 Resultados del Modelo

| Métrica | Valor |
|---------|-------|
| Exactitud (Accuracy) | 85% |
| Precisión (Precision) | 83% |
| Sensibilidad (Recall) | 84% |
| AUC-ROC | 0.89 |
| Tasa de Aprobación | 78% |

---

## 🔧 Configuración Personalizada

### Cambiar Paleta de Colores

Editar `client/src/index.css` en la sección `:root`:

```css
:root {
  --primary: oklch(0.45 0.15 220);        /* Azul primario */
  --secondary: oklch(0.55 0.12 160);      /* Verde/Cian */
  --accent: oklch(0.50 0.14 200);         /* Acentos */
  /* ... más variables ... */
}
```

### Actualizar Contenido

Editar `client/src/pages/Home.tsx` para modificar:
- Texto y descripciones
- Datos de gráficos
- Imágenes
- Estructura de pestañas

### Agregar Imágenes

1. Colocar imágenes en `client/public/images/`
2. Referenciar en el código:
   ```tsx
   <img src="/images/nombre-imagen.png" alt="Descripción" />
   ```

---

## 📝 Documentación Adicional

### Archivos Importantes

- **`client/src/pages/Home.tsx`**: Página principal con toda la lógica y contenido
- **`client/src/index.css`**: Estilos globales y variables de tema
- **`tailwind.config.ts`**: Configuración de Tailwind CSS
- **`vite.config.ts`**: Configuración de Vite

### Componentes Utilizados

- `Button`: Botones interactivos
- `Card`: Tarjetas de contenido
- `Tabs`: Sistema de pestañas
- `Badge`: Etiquetas
- Gráficos de Recharts (LineChart, PieChart, BarChart)

---

## 🐛 Solución de Problemas

### El servidor no inicia
```bash
# Limpiar caché y reinstalar
rm -rf node_modules pnpm-lock.yaml
pnpm install
pnpm dev
```

### Imágenes no se cargan
- Verificar que estén en `client/public/images/`
- Usar rutas absolutas: `/images/nombre.png`
- Limpiar caché del navegador (Ctrl+Shift+Del)

### Estilos no se aplican
- Ejecutar `pnpm build` para compilar Tailwind
- Verificar que los archivos estén guardados
- Recargar la página (Ctrl+F5)

---

## 📄 Licencia

© 2025 Ariel Carvajal Olaya. Todos los derechos reservados.

Este proyecto está disponible bajo licencia de uso educativo y de investigación. Se permite su uso, modificación y distribución con fines académicos y no comerciales.

---

## 👤 Autor

**Ariel Carvajal Olaya**
- Desarrollador e investigador especializado en Machine Learning aplicado a educación
- Tecnólogo en Desarrollo de Procesos de Mercadeo
- Año: 2025

---

## 🤝 Contribuciones

Las contribuciones, sugerencias y mejoras son bienvenidas. Por favor:

1. Fork el proyecto
2. Crear una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abrir un Pull Request

---

## 📞 Soporte

Para preguntas, sugerencias o reportar problemas, por favor contactar al autor o crear un issue en el repositorio.

---

## 🎓 Recursos Educativos

- [React Documentation](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [shadcn/ui](https://ui.shadcn.com)
- [Recharts](https://recharts.org)
- [Vite Guide](https://vitejs.dev)

---

**Última actualización:** Octubre 2025

