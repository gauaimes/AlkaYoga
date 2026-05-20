import { Component, OnInit, inject } from '@angular/core';

import { ClassService, YogaClass } from '../../core/services/class.service';

import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';

@Component({
  selector: 'app-classes',
  standalone: true,
  imports: [ButtonModule, TagModule],
  templateUrl: './classes.component.html',
  styleUrl: './classes.component.css'
})
export class ClassesComponent implements OnInit {
  classService = inject(ClassService);

  classes: YogaClass[] = [];

  ngOnInit() {
    this.classService.getClasses().subscribe((data) => {
      this.classes = data;
    });
  }

  getSeverity(difficulty: string): 'success' | 'info' | 'warn' | 'danger' {
    switch (difficulty) {
      case 'Beginner':
        return 'success';
      case 'All Levels':
        return 'info';
      case 'Intermediate':
        return 'warn';
      case 'Advanced':
        return 'danger';
      default:
        return 'info';
    }
  }
}
