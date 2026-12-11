import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  template: `<main class="container page-shell not-found"><span class="eyebrow">ERROR 404</span><h1>Esta ruta se fue AFK.</h1><p>No encontramos la página que buscas. Vuelve al inicio o explora el catálogo.</p><a class="button button-primary" routerLink="/">Volver al inicio</a></main>`,
  styles: [`.not-found{text-align:center;padding-top:100px;padding-bottom:100px}.not-found h1{font-family:'Space Grotesk',sans-serif;font-size:clamp(34px,6vw,58px);letter-spacing:-.05em}.not-found p{color:var(--muted);margin:0 auto 25px;max-width:460px;line-height:1.7}`],
})
export class NotFound {}
