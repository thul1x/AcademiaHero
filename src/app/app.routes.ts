import { Routes } from '@angular/router';
import { LandingPage } from './landing-page/landing-page';
import { Login } from './login/login';
import { Register } from './register/register';
import { Home } from './home/home';
import { CreateHero } from './create-hero/create-hero';
import { NotFound } from './not-found/not-found';

export const routes: Routes = [
  { path: '', component: LandingPage },
  { path: 'login', component: Login },
  { path: 'register', component: Register },
  { path: 'home', component: Home },
  { path: 'createhero', component: CreateHero },
  { path: '**', component: NotFound }
];