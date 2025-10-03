import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import {
  CreateProductDTO,
  Product,
  UpdateProductDTO,
} from 'src/app/models/product.model';

@Injectable({
  providedIn: 'root',
})
export class ProductsService {
  constructor(private http: HttpClient) {}

  private readonly API_URL = 'https://api.escuelajs.co/api/v1/products';

  getAllProducts() {
    return this.http.get<Product[]>(this.API_URL);
  }

  getProductById(id: number) {
    return this.http.get<Product>(`${this.API_URL}/${id}`);
  }

  create(data: CreateProductDTO) {
    return this.http.post<Product>(this.API_URL, data);
  }

  update(id: number, data: UpdateProductDTO) {
    return this.http.put<Product>(`${this.API_URL}/${id}`, data);
  }

  delete(id: number) {
    return this.http.delete<boolean>(`${this.API_URL}/${id}`);
  }
}
