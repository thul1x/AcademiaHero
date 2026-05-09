import { Component, inject } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { NgIf } from '@angular/common';
import { HeroService } from '../hero.service';

@Component({
  selector: 'app-create-hero',
  standalone: true,
  imports: [RouterLink, FormsModule, NgIf],
  templateUrl: './create-hero.html',
  styleUrl: './create-hero.scss'
})
export class CreateHero {
  private heroService = inject(HeroService);
  private router = inject(Router);

  success = false;

  form = {
    heroName: '',
    realName: '',
    city: '',
    power: '',
    strengthLevel: 5,
    status: 'ativo' as 'ativo' | 'inativo',
    score: 0
  };

  onSubmit() {
    if (!this.form.heroName || !this.form.realName || !this.form.city || !this.form.power) return;
    this.heroService.addHero({ ...this.form });
    this.success = true;
    setTimeout(() => this.router.navigate(['/home']), 1500);
  }
}
