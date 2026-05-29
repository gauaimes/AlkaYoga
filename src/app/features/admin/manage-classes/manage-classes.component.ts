import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { TextareaModule } from 'primeng/textarea';
import { FileUploadModule } from 'primeng/fileupload';
import { TagModule } from 'primeng/tag';

@Component({
  selector: 'app-manage-classes',
  standalone: true,
  imports: [
    CommonModule,
    TableModule,
    ButtonModule,
    DialogModule,
    InputTextModule,
    TextareaModule,
    FileUploadModule,
    TagModule
  ],
  templateUrl: './manage-classes.component.html'
})
export class ManageClassesComponent implements OnInit {
  classes: any[] = [];
  displayDialog: boolean = false;

  ngOnInit() {
    // Mock data for Admin table
    this.classes = [
      { id: 1, title: 'Sunrise Vinyasa Flow', instructor: 'Elena Rios', difficulty: 'All Levels', category: 'Flow', duration: 45 },
      { id: 2, title: 'Deep Restorative Yin', instructor: 'Marcus Chen', difficulty: 'Beginner', category: 'Restorative', duration: 60 }
    ];
  }

  showDialogToAdd() {
    this.displayDialog = true;
  }

  saveClass() {
    this.displayDialog = false;
    // In a real app, call service to save to .NET API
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
