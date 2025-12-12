import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

export const routes: Routes = [
  { 
    path: 'painel-principal', 
    loadComponent: () => import('./componentes/painel-principal/painel-principal')
      .then(m => m.PainelPrincipalComponent)
  },
  { 
    path: 'cadastro-produto', 
    loadComponent: () => import('./componentes/cadastro/cadastro')
      .then(m => m.CadastroProdutoComponent) 
  },
  { 
    path: 'cadastro-produto/:id', 
    loadComponent: () => import('./componentes/cadastro/cadastro')
      .then(m => m.CadastroProdutoComponent) 
  },
  { 
    path: '', 
    redirectTo: '/painel-principal', 
    pathMatch: 'full' as const  // 🔹 corrige o erro de tipagem
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
