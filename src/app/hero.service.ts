import { Injectable, signal, computed } from '@angular/core';

export interface Hero {
  id: number;
  heroName: string;
  realName: string;
  city: string;
  power: string;
  strengthLevel: number;
  status: 'ativo' | 'inativo';
  score: number;
}

@Injectable({
  providedIn: 'root'
})
export class HeroService {
  private heroes = signal<Hero[]>([
    { id: 1, heroName: 'Superman', realName: 'Clark Kent', city: 'Metrópolis', power: 'Super Força', strengthLevel: 10, status: 'ativo', score: 2500 },
    { id: 2, heroName: 'Batman', realName: 'Bruce Wayne', city: 'Gotham', power: 'Intelecto', strengthLevel: 9, status: 'ativo', score: 2100 },
    { id: 3, heroName: 'Noturno', realName: 'Bruno Grayson', city: 'São Paulo', power: 'Agilidade', strengthLevel: 7, status: 'inativo', score: 850 },
  ]);

  readonly allHeroes = this.heroes.asReadonly();

  readonly rankedHeroes = computed(() =>
    [...this.heroes()].sort((a, b) => b.score - a.score)
  );

  readonly totalHeroes = computed(() => this.heroes().length);
  readonly activeHeroes = computed(() => this.heroes().filter(h => h.status === 'ativo').length);
  readonly topScore = computed(() => Math.max(...this.heroes().map(h => h.score), 0));

  addHero(data: Omit<Hero, 'id'>): Hero {
    const id = Date.now();
    const hero: Hero = { id, ...data };
    this.heroes.update(list => [...list, hero]);
    return hero;
  }
}
