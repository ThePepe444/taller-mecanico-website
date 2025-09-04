# 🚗 Taller Mecánico - Sitio Web

Sitio web moderno para taller mecánico desarrollado con Next.js 14, TypeScript y Tailwind CSS.

## ✨ Características

- **Diseño Responsivo**: Optimizado para todos los dispositivos
- **Animaciones Interactivas**: Efectos de ondas con Framer Motion
- **SEO Optimizado**: Meta tags y estructura semántica
- **Performance**: Carga rápida y optimizada
- **Accesibilidad**: Cumple estándares de accesibilidad web

## 🛠️ Tecnologías

- **Next.js 14** - Framework React con App Router
- **TypeScript** - Tipado estático
- **Tailwind CSS** - Framework de estilos
- **Framer Motion** - Animaciones
- **Lucide React** - Iconos
- **Canvas 2D** - Efectos visuales

## 🚀 Instalación y Desarrollo

### Prerrequisitos
- Node.js 18+ 
- npm o yarn

### Instalación
```bash
# Clonar el repositorio
git clone [URL_DEL_REPOSITORIO]

# Instalar dependencias
npm install

# Ejecutar en desarrollo
npm run dev
```

### Scripts Disponibles
```bash
npm run dev          # Servidor de desarrollo
npm run build        # Construir para producción
npm run start        # Servidor de producción
npm run lint         # Linter
```

## 📁 Estructura del Proyecto

```
src/
├── app/                 # App Router de Next.js
│   ├── globals.css     # Estilos globales
│   ├── layout.tsx      # Layout principal
│   └── page.tsx        # Página principal
├── components/         # Componentes React
│   ├── Header.tsx      # Navegación
│   ├── Hero.tsx        # Sección principal
│   ├── Services.tsx    # Servicios
│   ├── About.tsx       # Acerca de
│   ├── Testimonials.tsx # Testimonios
│   ├── Contact.tsx     # Contacto
│   ├── Footer.tsx      # Pie de página
│   └── Waves.tsx       # Efecto de ondas
└── types/              # Tipos TypeScript
```

## 🌐 Despliegue en Netlify

### Opción 1: Despliegue Automático desde Git
1. Conecta tu repositorio de GitHub/GitLab a Netlify
2. Netlify detectará automáticamente la configuración
3. El despliegue se realizará automáticamente

### Opción 2: Despliegue Manual
1. Ejecuta `npm run build`
2. Sube la carpeta `.next` a Netlify
3. Configura las redirecciones en `netlify.toml`

### Configuración de Netlify
- **Build Command**: `npm run build`
- **Publish Directory**: `.next`
- **Node Version**: 18

## 🔧 Personalización

### Colores del Tema
Los colores principales están definidos en Tailwind:
- **Primario**: Rojo/Naranja (`red-600`, `orange-500`)
- **Secundario**: Negro/Gris (`gray-900`, `gray-800`)
- **Acentos**: Blanco (`white`)

### Contenido
- Edita los textos en cada componente
- Modifica las imágenes en la carpeta `public/`
- Ajusta los colores en las clases de Tailwind

## 📱 Responsive Design

El sitio está optimizado para:
- **Mobile**: 320px - 768px
- **Tablet**: 768px - 1024px
- **Desktop**: 1024px+

## 🎨 Efectos Visuales

### Componente Waves
- Efecto de ondas interactivo
- Respuesta al movimiento del mouse
- Animaciones suaves con Canvas 2D
- Configurable via props

## 📊 SEO y Performance

- Meta tags optimizados
- Estructura semántica HTML5
- Imágenes optimizadas
- Carga lazy de componentes
- Compresión de assets

## 🔒 Seguridad

- Headers de seguridad configurados
- Validación de inputs
- Sanitización de datos
- HTTPS obligatorio

## 📈 Analytics

Configura Google Analytics o similar:
1. Agrega el script en `layout.tsx`
2. Configura las variables de entorno
3. Implementa eventos personalizados

## 🐛 Troubleshooting

### Problemas Comunes
- **Build Error**: Verifica Node.js 18+
- **Styling Issues**: Revisa Tailwind CSS
- **Animation Problems**: Verifica Framer Motion

### Logs de Desarrollo
```bash
# Ver logs detallados
npm run dev -- --verbose

# Limpiar cache
rm -rf .next node_modules
npm install
```

## 📞 Soporte

Para soporte técnico o consultas:
- **Email**: [tu-email@ejemplo.com]
- **Teléfono**: [tu-teléfono]
- **Horario**: Lunes a Viernes 9:00 - 18:00

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver `LICENSE` para más detalles.

---

**Desarrollado con ❤️ para el taller mecánico**