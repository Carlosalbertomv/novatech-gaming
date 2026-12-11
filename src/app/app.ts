import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Footer } from './shared/footer/footer';
import { Navbar } from './shared/navbar/navbar';

@Component({
  imports: [RouterOutlet, Navbar, Footer],
  selector: 'nova-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {}
