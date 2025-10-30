import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLinkActive, RouterLink } from '@angular/router';
import { Auth } from "./auth/auth";
import { CopyrightDirective } from './copyright-directive';
import { ErrorDisplayComponent } from './error-display';

@Component({
  selector: 'app-root',
  imports: [RouterLink, RouterOutlet, RouterLinkActive, Auth, CopyrightDirective, ErrorDisplayComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('e-commerce');
}
