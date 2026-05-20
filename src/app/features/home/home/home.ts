import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { RippleModule } from 'primeng/ripple';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, ButtonModule, RippleModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {}
