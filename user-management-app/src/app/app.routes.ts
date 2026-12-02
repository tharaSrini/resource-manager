import { Routes } from '@angular/router';
import { CreateResource } from './features/create-resource/create-resource';
import { ViewResources } from './features/view-resources/view-resources';
import { AvailableResources } from './features/available-resources/available-resources';

export const routes: Routes = [
    {
    path: 'create',
    component: CreateResource
  },
  {
    path: 'view',
    component: ViewResources
  },
  {
    path: 'availableResources',
    component: AvailableResources
  },
  {
    path: '',
    redirectTo: 'view',
    pathMatch: 'full'
  }
];
