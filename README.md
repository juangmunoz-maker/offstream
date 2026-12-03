# OFFSTREAM · Tienda virtual (Entrega 1: Frontend funcional)

Tienda web de la marca de streetwear OFFSTREAM. Es el **Proyecto 2: Tienda virtual de catálogo y pedidos** del curso Desarrollo de Aplicaciones Web.
En esta entrega todo funciona en el navegador con **datos simulados** (JSON local + `localStorage`). No hay backend ni pasarela de pago.

## Tecnologías

| Capa | Elección | Por qué |
|---|---|---|
| Framework | Next.js 16 (App Router) + React 19 + TypeScript | Permitido por la propuesta; rutas por carpetas y tipado del modelo de datos. |
| Estilos | Tailwind CSS v4 (tema en `src/app/globals.css` con `@theme`) | Diseño consistente con tokens de color propios y diseño adaptable. |
| Estado | React Context + `useReducer` | Sin librerías extra; suficiente para sesión y carrito. |
| Datos | JSON en `src/data/` + capa `src/services/` | En la Entrega 2 solo se cambia el interior de los servicios por `fetch()` a la API. |

No se usan librerías adicionales: solo Next.js, React, TypeScript y Tailwind.

## Requisitos

- Node.js 20 o superior (`node -v`)
- npm
- Conexión a internet la primera vez (las fuentes se descargan de Google Fonts)

## Cómo ejecutar

```bash
npm install
node scripts/generate-placeholders.mjs   # genera las 10 imágenes de productos (solo la primera vez)
npm run dev                              # http://localhost:3000
```

En Windows/PowerShell, si aparece un error de "ejecución de scripts deshabilitada", usa `npm.cmd` y `npx.cmd`, o ejecuta una vez:
`Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned`.

Otros comandos: `npx tsc --noEmit` (tipos), `npm run lint` (lint), `npm run build` (build de producción).

Para reiniciar la demo desde cero: en la consola del navegador ejecutar `localStorage.clear()` y recargar.

## Perfiles y cuentas de prueba

El inicio de sesión es **simulado**: en `/login` se elige un perfil, sin contraseña.

| Perfil | Usuario | Puede |
|---|---|---|
| Cliente | Camila Restrepo (id 2) | Comprar, ver su historial y el detalle de sus pedidos |
| Administrador | Admin OFFSTREAM (id 1) | Ver todos los pedidos con búsqueda y detalle (solo lectura) |

Santiago Gómez (id 3) es otro cliente que solo aparece en los pedidos de ejemplo.

## Vistas

| Ruta | Acceso | Descripción |
|---|---|---|
| `/` | Público | Inicio: portada, "Lo nuevo" (4 productos más recientes) y texto de marca. |
| `/catalogo` | Público | Catálogo con búsqueda por nombre, filtro por categoría y rango de precio. Estados de carga, sin resultados y error. |
| `/producto/[id]` | Público | Detalle: imagen, precio, disponibilidad, selector de talla con stock por talla, cantidad y "Agregar al carrito". |
| `/carrito` | Público | Líneas del carrito, cambio de cantidad (limitado al stock), eliminar, vaciar y resumen. |
| `/login` | Público | Selector de perfil (cliente o administrador). Regresa a la página que se intentaba abrir. |
| `/checkout` | Cliente | Formulario de datos de entrega con validaciones y resumen del pedido. Al confirmar crea el pedido y vacía el carrito. |
| `/pedido/[id]` | Cliente (solo propios) / Admin | Confirmación y detalle del pedido: ítems, precio unitario, total y datos de entrega. |
| `/mis-pedidos` | Cliente | Historial de pedidos del cliente, desplegables con sus ítems. |
| `/admin/pedidos` | Administrador | Todos los pedidos con totales, búsqueda por cliente o número y detalle de ítems y entrega. |

Protección por perfil (`src/components/auth/RoleGuard.tsx`): sin sesión redirige a `/login`; con el perfil incorrecto muestra "Sin permisos".

## Casos para la demostración

- **Datos inválidos:** en `/checkout`, enviar el formulario vacío o con un celular que no empiece por 3 o no tenga 10 dígitos.
- **Recurso inexistente:** `/producto/999`, `/pedido/9999` o cualquier ruta que no exista.
- **Falta de permisos:** entrar a `/admin/pedidos` como cliente, a `/checkout` como admin, o abrir `/pedido/1002` (de Santiago) como Camila.
- **Conflicto de negocio:** no se puede agregar más unidades que el stock de la talla; las tallas agotadas aparecen tachadas; el Hoodie "Silencio" está agotado. `createOrder` vuelve a validar el stock antes de confirmar.
- **Error del servidor:** activar en el pie de página "Modo demo: simular error del servidor" y recargar el catálogo (aparece "Reintentar").
- **Carga:** cada consulta tiene una latencia simulada de 500 ms (esqueletos y spinners).

## Decisiones de diseño

- **Identidad visual:** estética editorial y minimalista, con neutros cálidos (`paper`, `sand`, `line`, `stone`, `muted`, `ink-soft`, `ink`), mucho espacio en blanco e imágenes grandes en formato 4:5.
- **Tipografía:** Montserrat sustituye a Proxima Nova (que es de pago); Playfair Display Italic para los acentos, como pide el manual de marca. El logo es por ahora un wordmark de texto.
- **Arquitectura:** Páginas → Contextos → Servicios → Datos. Los componentes nunca leen los JSON directamente.
- **Reglas de negocio imitadas en el cliente:** `createOrder` recibe solo `product_id`, `size` y `quantity`; calcula el precio unitario vigente y el total, y valida el stock. Así funcionará el backend en la Entrega 2.
- **Componentes reutilizables:** `Button`, `Input`, `Select`, `Textarea`, `Badge`, `Spinner`, `EmptyState`, `ErrorState`, `Toast`, `QuantityInput`, `OrderItemsList`, entre otros.
- **Adaptable:** grilla de 2/3/4 columnas, menú móvil, filtros plegables en móvil y tablas que se convierten en tarjetas.

## Estructura

```
src/
  app/          páginas (rutas en español)
  components/   ui/, layout/, catalog/, product/, home/, auth/, cart/, checkout/, orders/
  context/      AuthContext (sesión simulada), CartContext (carrito)
  data/         users, categories, products, orders (JSON) + index.ts
  lib/          constantes, formato COP/fechas, stock, validaciones, hooks
  services/     auth, categories, products, orders (acceso a datos)
  types/        tipos TypeScript del modelo
scripts/        generate-placeholders.mjs (imágenes SVG de productos)
```

## Datos simulados

Coherentes con el modelo sugerido en la propuesta (`users`, `categories`, `products`, `orders`, `order_items`). Los nombres de campos están en inglés y `snake_case`.

- **users (3):** 1 administrador y 2 clientes.
- **categories (3):** Hoodies, Joggers, Camisetas.
- **products (10):** 4 hoodies, 3 joggers, 3 camisetas, con precios en COP (de $89.900 a $229.900) y stock por talla S, M, L y XL. En el backend el stock por talla será una tabla `product_sizes`.
- **orders (5):** con sus `items` (order_items) anidados, el precio unitario vigente y los estados `pending`, `shipped` y `delivered`.

Claves de `localStorage`: `offstream_session` (sesión), `offstream_cart` (carrito), `offstream_orders` (pedidos creados en la demo), `offstream_force_error` (error simulado).

## Supuestos

1. El login es simulado: el perfil "cliente" siempre corresponde a Camila Restrepo.
2. La vista de administrador es de solo lectura: no cambia estados ni edita productos (el CRUD es de la Entrega 2).
3. Confirmar un pedido **no descuenta stock**; eso se hará en el servidor en la Entrega 2.
4. Los pedidos creados en la demo se guardan en el `localStorage` del navegador y se suman a los de `orders.json`.
5. No hay pasarela de pago ni costo de envío (pago contra entrega).
6. Las imágenes son SVG de referencia; se reemplazan por fotos con el mismo nombre de archivo en `public/products/`.

## Próxima entrega

En la Entrega 2 se reemplaza el interior de `src/services/*.ts` por peticiones HTTP a una API REST con PostgreSQL. Los tipos de `src/types/index.ts` ya siguen el modelo de datos.
