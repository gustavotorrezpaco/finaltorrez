import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Formulario } from './pages/formulario/formulario';

const routes: Routes = [
  {path: 'home', component: Home},
  {path: 'formulario', component: Formulario},
  {path: '**', redirectTo: 'home' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
