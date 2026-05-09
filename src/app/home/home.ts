import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgFor, NgIf, TitleCasePipe, DecimalPipe } from '@angular/common';
import { HeroService } from '../hero.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, NgFor, NgIf, TitleCasePipe, DecimalPipe],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home {
  heroService = inject(HeroService);
  heroes = this.heroService.rankedHeroes;
}
