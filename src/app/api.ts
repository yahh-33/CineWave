import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Api {
  constructor(private http: HttpClient) {}
  getAllProducts() {
    return this.http.get("https://jsonfakery.com/movies/paginated");

  }
   getSingleProduct(id: string) {
  return this.http.get(
    `https://jsonfakery.com/movies/${id}`
  );
}

}
