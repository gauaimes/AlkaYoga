import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { RippleModule } from 'primeng/ripple';

@Component({
  selector: 'app-home',
  imports: [CommonModule, ButtonModule, RippleModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {}
