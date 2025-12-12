import { Component } from '@angular/core';
import { RouterModule } from '@angular/router'; 
import { CommonModule } from '@angular/common'; 

@Component({
  selector: 'app-menu',
  standalone: true, // <-- importante
  imports: [RouterModule, CommonModule], 
  templateUrl: './menu.html',
  styleUrls: ['./menu.css']
})
export class Menu { }
