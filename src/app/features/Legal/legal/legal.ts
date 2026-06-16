import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';

@Component({
  selector: 'app-legal',
  imports: [CommonModule, RouterModule],
  templateUrl: './legal.html',
  styleUrl: './legal.css',
})
export class Legal implements OnInit {
  private route = inject(ActivatedRoute);
  activeTab = signal<'privacy' | 'terms'>('privacy');

  ngOnInit() {
    // Listen for ?view=terms or ?view=privacy in the URL
    this.route.queryParams.subscribe(params => {
      if (params['view'] === 'terms') {
        this.activeTab.set('terms');
      } else {
        this.activeTab.set('privacy');
      }
    });
  }
}