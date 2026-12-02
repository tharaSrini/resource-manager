import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { Resource } from '../../services/resource';

@Component({
  imports: [],
  selector: 'app-available-resources',
  styleUrl: './available-resources.css',
  templateUrl: './available-resources.html',
})
export class AvailableResources implements OnInit {

  private resourceService = inject(Resource);
  private cdr = inject(ChangeDetectorRef);

  availableResources: any[] = [];

  ngOnInit(): void {
    this.resourceService.getAvailableResources().subscribe({
      next: (resp) => {
        this.availableResources = resp.filter(
          (resource) => resource.capacity > 0
        );

        this.cdr.markForCheck();

        console.log('Available Resources:', this.availableResources);
      },
      error: (err) => {
        console.error('Error fetching available resources:', err);
      }
    });
  }
}