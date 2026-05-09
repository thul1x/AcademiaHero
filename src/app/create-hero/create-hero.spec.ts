import { Component } from '@angular/core';
import { RouterLink, Router } from '@angular/router'; // Adicione Router

@Component({
  selector: 'app-create-hero',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './create-hero.html',
  styleUrl: './create-hero.scss'
})
export class CreateHeroComponent {
  constructor(private router: Router) {} // Injeta o navegador do Angular

  salvarNoNavegador(nome: string, poder: string) {
    if (nome && poder) {
      // Guarda os dados na "gavetinha" do navegador
      localStorage.setItem('heroiCadastrado', JSON.stringify({ nome, poder }));
      
      // Força a volta para a home
      this.router.navigate(['/home']);
    } else {
      alert("Preencha os campos, recruta!");
    }
  }
}