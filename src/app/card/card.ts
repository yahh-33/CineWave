import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-card',
  imports: [],
  templateUrl: './card.html',
  styleUrl: './card.css',
})
export class Card {
  @Input() movieData: any;

  constructor(private router: Router) {}

  goToDetails() {
    this.router.navigate(['/singlepage', this.movieData.id], {
      state: { movie: this.movieData }   // ← pass data here
    });
  }
}