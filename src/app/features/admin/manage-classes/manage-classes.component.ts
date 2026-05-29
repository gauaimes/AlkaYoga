import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { TextareaModule } from 'primeng/textarea';
import { FileUploadModule } from 'primeng/fileupload';
import { TagModule } from 'primeng/tag';
import { FormsModule } from '@angular/forms';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';

@Component({
  selector: 'app-manage-classes',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    TableModule,
    ButtonModule,
    DialogModule,
    InputTextModule,
    TextareaModule,
    FileUploadModule,
    TagModule,
    IconFieldModule,
    InputIconModule
  ],
  templateUrl: './manage-classes.component.html'
})
export class ManageClassesComponent implements OnInit {
  classes: any[] = [];
  displayDialog: boolean = false;
  searchQuery: string = '';

  get filteredClasses() {
    if (!this.searchQuery) return this.classes;
    const q = this.searchQuery.toLowerCase();
    return this.classes.filter(c => 
      c.title.toLowerCase().includes(q) || 
      c.instructor.toLowerCase().includes(q) ||
      c.category.toLowerCase().includes(q)
    );
  }

  ngOnInit() {
    // Mock data for Admin table
    this.classes = [
      { id: 1, title: 'Sunrise Vinyasa Flow', instructor: 'Elena Rios', difficulty: 'All Levels', category: 'Flow', duration: 45 },
      { id: 2, title: 'Deep Restorative Yin', instructor: 'Marcus Chen', difficulty: 'Beginner', category: 'Restorative', duration: 60 }
    ];
  }
  classForm: any = {};

  showDialogToAdd() {
    this.classForm = {};
    this.displayDialog = true;
  }

  saveClass() {
    this.classForm.id = Date.now();
    this.classes.unshift({ ...this.classForm });
    this.displayDialog = false;
  }

  getSeverity(difficulty: string): 'success' | 'info' | 'warn' | 'danger' {
    switch (difficulty) {
      case 'Beginner': return 'success';
      case 'All Levels': return 'info';
      case 'Intermediate': return 'warn';
      case 'Advanced': return 'danger';
      default: return 'info';
    }
  }
}
