import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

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
  route = inject(ActivatedRoute);

  allClasses: YogaClass[] = [];
  classes: YogaClass[] = [];
  selectedCategory: string | null = null;

  ngOnInit() {
    this.classService.getClasses().subscribe((data) => {
      this.allClasses = data;
      this.filterClasses();
    });

    this.route.queryParams.subscribe(params => {
      this.selectedCategory = params['category'] || null;
      this.filterClasses();
    });
  }

  filterClasses() {
    if (this.selectedCategory) {
      this.classes = this.allClasses.filter(c => c.category.toLowerCase() === this.selectedCategory?.toLowerCase());
    } else {
      this.classes = [...this.allClasses];
    }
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
