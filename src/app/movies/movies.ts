import { Component, OnInit, ChangeDetectorRef } from '@angular/core';  // ← Add ChangeDetectorRef
import { Card } from '../card/card';
import { Api } from '../api';

@Component({
  selector: 'app-movies',
  imports: [Card],
  templateUrl: './movies.html',
  styleUrl: './movies.css',
})
export class Movies implements OnInit {

  movies: any[] = [];

  constructor(
    private api: Api,
    private cdr: ChangeDetectorRef   // ← Inject it
  ) {}

  ngOnInit() {
    console.log("Movies Component Loaded");

    this.api.getAllProducts().subscribe((res: any) => {
      console.log('API Response:', res);
      this.movies = res.data;
      this.cdr.detectChanges();   // ← Add this line
    });
  }
}