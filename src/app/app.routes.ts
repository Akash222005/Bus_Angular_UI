
import { Routes } from "@angular/router";
import { authGuard } from "./guard/auth.guard";

export const routes: Routes = [

  { path: '', redirectTo: 'home', pathMatch: 'full' },

  {
    path: 'home',
    loadComponent: () =>
      import('./pages/home/home.component').then(m => m.HomeComponent)
  },

  {
    path: 'masters',
    canActivate: [authGuard],
    children: [

      {
        path: 'bus',
        loadComponent: () =>
          import('./component/bus-list/bus-list.component').then(m => m.BusListComponent)
      },

      {
        path: 'bus/create',
        loadComponent: () =>
          import('./component/bus-form/bus-form.component').then(m => m.BusFormComponent)
      },

      {
        path: 'bus/edit/:id',
        loadComponent: () =>
          import('./component/bus-form/bus-form.component').then(m => m.BusFormComponent)
      }

    ]
  },

  {
    path: 'exit',
    canActivate: [authGuard],
    children: [
      {
        path: 'logout',
        loadComponent: () =>
          import('./pages/logout/logout.component').then(m => m.LogoutComponent)
      }
    ]
  },

  {
    path: '**',
    redirectTo: 'home'
  }

];