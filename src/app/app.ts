import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from "./core/layout/header/header/header";
import { FooterComponent } from "./core/layout/footer/footer.component";


@Component({
  selector: 'app-root',
  imports: [Header, FooterComponent, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Yoga_1');
}
