# Arquitectura Refactorizada - Frontend CRUD Angular

## Estructura del Proyecto

```
src/app/
├── core/                          # Servicios y configuración global
│   ├── services/
│   │   ├── api.service.ts        # Servicio HTTP con tipado fuerte
│   │   └── index.ts              # Barrel export
│   └── index.ts                  # Barrel export
│
├── features/                      # Módulos de features específicas
│   └── products/                  # Feature de productos
│       ├── components/
│       │   ├── product-form/
│       │   │   ├── product-form.component.ts    # Componente de formulario
│       │   │   ├── product-form.component.html
│       │   │   ├── product-form.component.scss
│       │   │   └── index.ts
│       │   └── index.ts          # Barrel export
│       ├── models/
│       │   ├── product.model.ts  # Interfaces/Types
│       │   └── index.ts          # Barrel export
│       ├── products.component.ts # Componente contenedor
│       └── index.ts              # Barrel export
│
├── shared/                        # Código compartido (pipes, directives, utils)
│   ├── pipes/
│   │   ├── format-date.pipe.ts   # Pipe para formatear fechas
│   │   └── index.ts              # Barrel export
│   └── index.ts                  # Barrel export
│
├── app.component.ts              # Componente raíz minimal
├── app.component.html
├── app.component.scss
├── app.config.ts                 # Configuración global de providers
└── main.ts
```

## Mejores Prácticas Implementadas

### 1. **Separación de Responsabilidades**
- **Core**: Servicios compartidos y configuración global (ApiService)
- **Features**: Lógica específica del dominio (Products)
- **Shared**: Componentes, pipes y directives reutilizables

### 2. **Tipado Fuerte**
- Interfaces (`Product`, `CreateProductDto`, `UpdateProductDto`) en `product.model.ts`
- Métodos del servicio con tipos de retorno explícitos
- Sin uso de `any` en componentes

### 3. **Barrel Exports**
Cada carpeta tiene un `index.ts` que exporta sus públicos para importaciones limpias:
```typescript
import { ApiService } from '@core/services';
import { ProductsComponent, Product } from '@features/products';
```

### 4. **Componentes Reutilizables**
- `ProductFormComponent`: Maneja creación Y actualización con `@Input() editingProductData`
- `ProductsComponent`: Contenedor inteligente que gestiona la lógica
- Separación entre presentación y contenedor

### 5. **Pipes Custom**
- `FormatDatePipe`: Reutilizable en templates sin métodos en el componente
```html
<td>{{ product.creadoEn | formatDate }}</td>
```

### 6. **Signals y Reactividad**
- Uso de `signal()` para estado reactivo
- Componentes standalone (sin NgModules)
- @Input con setter para manejo de propiedades complejas

### 7. **Documentación**
- JSDoc comments en cada servicio y componente
- Explicación de responsabilidades en los comentarios

## Patrón de Flujo de Datos

```
AppComponent (root)
    ↓
checkHealth() → ApiService → API Backend
    ↓
ProductsComponent (feature container)
    ├── signal: products[]
    ├── signal: editingProduct
    ├── loadProducts() → ApiService.getAllProducts()
    ├── onDeleteProduct(id) → ApiService.deleteProduct()
    ├── onEditProduct(product) → set editingProduct signal
    └── [editingProductData]="editingProduct()"
        ↓
        ProductFormComponent
        ├── @Input editingProductData
        ├── @Output productAdded
        ├── @Output productUpdated
        ├── onSubmit() → ApiService.createProduct() O updateProduct()
        └── [editingProductData] binding
```

## Importaciones Limpias

**Antes:**
```typescript
import { ApiService } from '../../../service/api.service';
import { ProductFormComponent } from '../../../product-form/product-form.component';
```

**Después:**
```typescript
import { ApiService } from '@core/services';
import { ProductFormComponent, Product } from '@features/products';
```

## Próximas Mejoras Opcionales

1. **HTTP Interceptor** en `core/interceptors/` para manejo global de errores
2. **State Management** con NgRx o Akita para apps más complejas
3. **Guards** en `core/guards/` para rutas protegidas
4. **Validators** compartidos en `shared/validators/`
5. **Unit Tests** siguiendo la estructura (`*.spec.ts`)

---

**Ventajas de esta arquitectura:**
- ✅ Escalable y fácil de mantener
- ✅ Componentes reutilizables y desacoplados
- ✅ Tipo-segura (strong typing)
- ✅ Fácil de testear
- ✅ Sigue patrones de Angular moderno
- ✅ Barrels para importaciones limpias
