import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-about',
  imports: [CommonModule, TranslateModule, ButtonModule],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About { }
