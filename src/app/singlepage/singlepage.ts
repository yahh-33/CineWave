import { Component, OnInit } from '@angular/core';
import { UpperCasePipe } from '@angular/common';

@Component({
  selector: 'app-singlepage',
  imports: [UpperCasePipe],
  templateUrl: './singlepage.html',
  styleUrl: './singlepage.css',
})
export class Singlepage implements OnInit {

  singleData: any = null;

  ngOnInit() {
    this.singleData = history.state.movie;  // ← read data here
  }
}