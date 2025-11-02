# Qisur Challenge Frontend

Dashboard de gestión de productos y categorías con visualización de datos en tiempo real.

## 🚀 Quick Start

### Instalación

```bash
# Clonar repositorio
git clone <repository-url>
cd qisur-challenge-frontend

# Instalar dependencias
pnpm install

# Ejecutar en desarrollo
pnpm run dev

# Build para producción
pnpm run build
```

### Scripts disponibles

- `pnpm run dev` - Inicia servidor de desarrollo (Vite)
- `pnpm run build` - Compila TypeScript y genera build
- `pnpm run lint` - Ejecuta ESLint
- `pnpm run preview` - Preview del build

## 📋 Características

- **Dashboard**: Visualización de estadísticas con gráficos en tiempo real
- **Gestión de Productos**: CRUD completo con paginación y filtros
- **Gestión de Categorías**: Crear, editar y eliminar categorías
- **Sincronización en Tiempo Real**: WebSocket simulator para actualizaciones
- **Persistencia Local**: LocalStorage para mantener datos entre sesiones
- **Validación de Formularios**: Zod + React Hook Form
- **Diseño Responsivo**: TailwindCSS + componentes adaptables

## 🏗️ Stack Tecnológico

- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **TailwindCSS** - Styling
- **React Router** - Navigation
- **React Hook Form** - Form management
- **Zod** - Schema validation
- **ApexCharts** - Data visualization
- **Axios** - HTTP client
- **React Hot Toast** - Notifications

## 📁 Estructura del Proyecto

```
src/
├── components/        # Componentes reutilizables
│   ├── UI/           # Componentes base (Modal, Input, etc)
│   ├── layout/       # Layout principal (Header, Sidebar)
│   ├── products/     # Componentes de productos
│   ├── categories/   # Componentes de categorías
│   └── dashboard/    # Componentes del dashboard
├── pages/            # Páginas principales
├── context/          # Global state (AppStateContext)
├── hooks/            # Custom hooks
├── services/         # API y WebSocket
├── schemas/          # Validaciones Zod
├── types/            # TypeScript interfaces
└── utils/            # Funciones auxiliares
```

## 🔧 Configuración

- **TypeScript**: `tsconfig.json` con strict mode
- **Tailwind**: `tailwind.config.cjs` con tema personalizado
- **ESLint**: Configuración en `eslint.config.js`
- **Vite**: Configuración en `vite.config.ts`
