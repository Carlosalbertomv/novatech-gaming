import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', title: 'Inicio | NovaTech Gaming', loadComponent: () => import('./features/home/home').then((m) => m.Home) },
  { path: 'nosotros', title: 'Nosotros | NovaTech Gaming', loadComponent: () => import('./features/about/about').then((m) => m.About) },
  { path: 'productos', title: 'Catálogo | NovaTech Gaming', loadComponent: () => import('./features/products/products').then((m) => m.Products) },
  { path: 'productos/:id', title: 'Detalle | NovaTech Gaming', loadComponent: () => import('./features/product-detail/product-detail').then((m) => m.ProductDetail) },
  { path: 'carrito', title: 'Carrito | NovaTech Gaming', loadComponent: () => import('./features/cart/cart').then((m) => m.Cart) },
  { path: 'checkout', title: 'Checkout | NovaTech Gaming', loadComponent: () => import('./features/checkout/checkout').then((m) => m.Checkout) },
  { path: 'contacto', title: 'Contacto | NovaTech Gaming', loadComponent: () => import('./features/contact/contact').then((m) => m.Contact) },
  { path: '**', title: 'Página no encontrada | NovaTech Gaming', loadComponent: () => import('./features/not-found/not-found').then((m) => m.NotFound) },
];
