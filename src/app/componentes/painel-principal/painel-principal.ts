import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ProdutoService } from '../../servicos/produto';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-painel-principal',
  templateUrl: './painel-principal.html',
  styleUrls: ['./painel-principal.css'],
  imports: [CommonModule]  // ✅ IMPORTANTE!
})
export class PainelPrincipalComponent implements OnInit {
  produtos: any[] = [];

  constructor(private produtoService: ProdutoService, private router: Router) {
  console.log('PainelPrincipalComponent construído');
  }


  ngOnInit(): void {
  console.log('PainelPrincipalComponent iniciado');
  this.listarProdutos();
  }


  listarProdutos() {
    console.log('Chamando ProdutoService...');
    this.produtoService.obterProdutos().subscribe({
      next: (dados) => {
        console.log('Dados recebidos do JSON Server:', dados);
        this.produtos = dados;
      },
      error: (err) => console.error('Erro ao obter produtos:', err)
    });
  }



  excluirProduto(id: number) {
    if (confirm("Deseja realmente excluir este produto?")) {
      this.produtoService.deletarProduto(id).subscribe(() => {
        alert("Produto excluído com sucesso!");
        this.listarProdutos();
      });
    }
  }

  editarProduto(id: number) {
    this.router.navigate(['/cadastro-produto', id]);
  }
}
