import { afterNextRender, ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { Resource } from '../../services/resource';

@Component({
  imports: [],
  selector: 'app-view-resources',
  styleUrl: './view-resources.css',
  templateUrl: './view-resources.html',
})
export class ViewResources {
  private resourceService = inject(Resource);
  private cdr = inject(ChangeDetectorRef);

  resources: any[] = [];

  constructor() {
    afterNextRender(() => {
      this.loadResources();
    });
  }

  loadResources(): void {
    this.resourceService.getResources().subscribe({
      next: (resp) => {
        this.resources = [...resp];
        console.log('Fetched Resources:', this.resources);
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error fetching resources:', err);
      }
    });
  }

}
