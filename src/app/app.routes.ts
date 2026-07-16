import { Routes } from '@angular/router';
import { CatalogoComponent } from './pages/catalogo/catalogo';
import { DetalleComponent } from './pages/detalle/detalle';

export const routes: Routes = [
  { path: '', component: CatalogoComponent },
  { path: 'detalle/:id', component: DetalleComponent },
  { path: '**', redirectTo: '' }
];