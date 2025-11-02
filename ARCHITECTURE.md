# Arquitectura y Decisiones de Diseño

## 🏗️ Estructura de Componentes

### Atomic Design Pattern

Los componentes están organizados en capas según su complejidad:

#### **UI Components** (`components/UI/`)
Componentes base reutilizables sin lógica de negocio:
- `Modal.tsx` - Modal genérico para diálogos
- `Input.tsx` - Input con validación
- `Button.tsx` - Botón estándar
- `Card.tsx` - Contenedor de contenido
- `Select.tsx` - Selector personalizado
- `Pagination.tsx` - Paginación de listas

#### **Layout** (`components/layout/`)
Estructura principal de la aplicación:
- `Header.tsx` - Encabezado con navegación
- `Sidebar.tsx` - Menú lateral
- `MainLayout.tsx` - Layout principal

#### **Products** (`components/products/`)
Componentes específicos de gestión de productos:
- `ProductForm.tsx` - Formulario CRUD
- `ProductFilters.tsx` - Filtros y búsqueda
- `ProductTable.tsx` - Tabla de productos
- `PriceChart.tsx` - Gráfico de precios
- `StockChart.tsx` - Gráfico de inventario

#### **Categories** (`components/categories/`)
Componentes para gestión de categorías:
- `CategoryForm.tsx` - Formulario de categorías
- `CategoryList.tsx` - Lista de categorías

#### **Dashboard** (`components/dashboard/`)
Componentes de visualización:
- `StatCard.tsx` - Tarjeta de estadísticas
- `RevenueChart.tsx` - Gráfico de ingresos
- `StockOverview.tsx` - Resumen de inventario

## 🧠 State Management

### Global State (AppStateContext)

Utilizamos Context API + useReducer para estado global:

```typescript
// Acceso en cualquier componente
const { state, dispatch } = useAppState();

// Actions disponibles
- ADD_PRODUCT
- UPDATE_PRODUCT
- DELETE_PRODUCT
- ADD_CATEGORY
- UPDATE_CATEGORY
- DELETE_CATEGORY
```

**Ventajas:**
- Sin dependencias externas (Redux)
- Suficiente para la complejidad actual
- Fácil de testear

### Local State

Cada componente maneja su estado local con `useState` cuando es apropiado:
- Formularios (valores de inputs)
- UI (modales abiertos/cerrados)
- Paginación (página actual)

## 🔌 Custom Hooks

### `useProducts()`
Gestiona operaciones CRUD de productos:
```typescript
const { products, loading, error, addProduct, updateProduct, deleteProduct } = useProducts();
```

### `useCategories()`
Gestiona categorías:
```typescript
const { categories, loading, addCategory, updateCategory, deleteCategory } = useCategories();
```

### `usePagination()`
Lógica de paginación reutilizable:
```typescript
const { currentPage, totalPages, paginatedItems, goToPage } = usePagination(items, itemsPerPage);
```

### `useWebSocketSimulator()`
Simula actualizaciones en tiempo real:
```typescript
const { isConnected, data } = useWebSocketSimulator();
```

### `useDashboardSync()`
Sincroniza datos del dashboard con WebSocket:
```typescript
const { dashboardData } = useDashboardSync();
```

## 📡 Servicios

### `websocketSimulator.ts`
Simula conexión WebSocket para actualizaciones en tiempo real:
- `getProducts()` - Obtiene productos
- `getCategories()` - Obtiene categorías
- `subscribe()` - Se suscribe a cambios

### `persistenceService.ts`
Maneja persistencia en LocalStorage:
- `saveState()` - Guarda estado
- `loadState()` - Carga estado
- `clearState()` - Limpia datos

### `mockData.ts`
Datos iniciales para desarrollo:
- Productos de ejemplo
- Categorías predefinidas

## 🎨 Decisiones de Diseño

### 1. **Validación con Zod**
- Validación en cliente antes de enviar
- Esquemas reutilizables
- Mensajes de error claros

### 2. **Formularios con React Hook Form**
- Rendimiento optimizado (re-renders mínimos)
- Integración con Zod
- Manejo eficiente de errores

### 3. **Gráficos con ApexCharts**
- Visualización interactiva
- Temas claros/oscuros
- Exportación de datos

### 4. **Estilos con TailwindCSS**
- Utility-first CSS
- Tema personalizado en `tailwind.config.cjs`
- Responsive design built-in

### 5. **Notificaciones con React Hot Toast**
- Feedback inmediato al usuario
- Estilos personalizados
- Posicionamiento configurable

### 6. **Routing con React Router v7**
- Navegación declarativa
- Lazy loading de páginas
- Parámetros de URL para filtros

## 📊 Flujo de Datos

```
User Action
    ↓
Component (useState/useForm)
    ↓
Custom Hook (useProducts, useCategories)
    ↓
AppStateContext (dispatch action)
    ↓
AppReducer (actualiza state)
    ↓
Component re-renders
    ↓
persistenceService (guarda en localStorage)
```

## 🔄 Ciclo de Vida Típico

### Crear Producto
1. Usuario completa `ProductForm`
2. React Hook Form valida con Zod
3. `useProducts().addProduct()` se ejecuta
4. Dispatch `ADD_PRODUCT` action
5. AppReducer actualiza state
6. `persistenceService` guarda cambios
7. Toast notifica éxito
8. Tabla se re-renderiza

### Actualizar en Tiempo Real
1. `useWebSocketSimulator` recibe datos
2. `useDashboardSync` procesa cambios
3. Dispatch `UPDATE_PRODUCT` action
4. Dashboard se actualiza automáticamente
5. Gráficos se re-calculan

## 🚀 Performance

- **React.memo** en componentes puros (StatCard, Chart)
- **useMemo** para cálculos costosos (totales, promedios)
- **useCallback** en manejadores de eventos
- **Lazy loading** de páginas con React Router
- **Paginación** para listas grandes

## 📝 Convenciones

- **Componentes**: PascalCase (`ProductForm.tsx`)
- **Hooks**: camelCase con prefijo `use` (`useProducts.ts`)
- **Funciones**: camelCase (`handleSubmit`)
- **Constantes**: SCREAMING_SNAKE_CASE (`MAX_ITEMS_PER_PAGE`)
- **Interfaces**: PascalCase con prefijo `I` (`IProduct`)
