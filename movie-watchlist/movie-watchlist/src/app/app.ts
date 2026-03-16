import { Component } from '@angular/core';
import { MoviesComponent } from './movies/movies';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [MoviesComponent],
  template: `<app-movies></app-movies>`
})
export class AppComponent {}