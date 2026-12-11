# NovaTech Gaming

SPA de catálogo gaming construida con Angular standalone, Angular Router y SCSS. Incluye Inicio, Nosotros, catálogo, detalle por producto, carrito, checkout simulado y Contacto.

## Desarrollo

```bash
npm install
npm start
```

Abre `http://localhost:4200/`. El catálogo usa datos de ejemplo en `src/app/core/data/products.ts`. Los datos de contacto y WhatsApp son marcadores de ejemplo; reemplázalos antes de publicar. Las imágenes y tipografías se cargan desde servicios externos.

## Validación

```bash
npm test
npm run build
```

## Organización

- `src/app/core/`: catálogo mock y servicios de productos, carrito y contacto.
- `src/app/models/`: modelos de productos, carrito y mensajes.
- `src/app/shared/`: navbar, footer y tarjeta de producto reutilizable.
- `src/app/features/`: páginas independientes cargadas por ruta.
- `src/styles.scss`: tokens, utilidades y estilos globales.

El carrito se guarda en `sessionStorage` durante la sesión. El checkout no cobra ni transmite datos y solo simula la confirmación del pedido.
