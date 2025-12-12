import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Menu } from './componentes/menu/menu';
import { Rodape } from './componentes/rodape/rodape';
import { FormsModule } from '@angular/forms'; // <-- Necessário adicionar essa importação

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Menu, Rodape, FormsModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})

export class App {
  protected readonly title = signal('loja-jogos');
}