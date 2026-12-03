# Brote 🌿

Tienda online de plantas y macetas, hecha con React como entrega final del curso. Los productos se leen desde Firestore, se pueden cargar desde un panel de administración con login y las imágenes se suben a ImgBB.

**Sitio publicado:** https://brote-puce.vercel.app/

## Acceso al panel de administración

Para probar la carga de productos hay que ingresar al login del panel:

- **Ruta:** `/admin/login` (por ejemplo `https://TU-SITIO/admin/login`)
- **Usuario:** `admin@admin.com`
- **Contraseña:** `admin123`

Después del login se abre el panel (`/admin/dashboard`) y desde ahí, el botón **«Cargar producto»** lleva al formulario de alta (`/admin/products/new`).

## Funcionalidades

- Catálogo de productos y filtro por categoría (`interior`, `exterior`, `macetas`).
- Vista de detalle de cada producto.
- Carrito de compras: agregar, eliminar, total a pagar y finalizar compra, con contador en el menú.
- Login de administrador con Firebase Authentication y rutas protegidas.
- Formulario de alta de productos con validación y subida de la foto a ImgBB.

## Rutas

| Ruta | Descripción |
|---|---|
| `/` | Catálogo completo |
| `/category/:category` | Catálogo filtrado por categoría |
| `/product/:id` | Detalle del producto |
| `/cart` | Carrito |
| `/admin/login` | Login de administrador |
| `/admin/dashboard` | Panel de administración (protegida) |
| `/admin/products/new` | Formulario de alta de productos (protegida) |
| `/admin/products/success/:id` | Confirmación de producto cargado (protegida) |

## Estructura principal

```
src/
  components/    Header, Nav, Footer, Item, ItemList, ItemDetail, Cart, Login, adminComponents
  context/       CartContext y AuthContext
  firebase/      Configuración de Firebase
  layouts/       PublicLayout y AdminLayout
  services/      productsService (Firestore) y uploadImage (ImgBB)
  utils/         validateProduct
```

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.
