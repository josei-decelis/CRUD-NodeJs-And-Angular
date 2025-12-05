import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from '../../../core/services/api.service';
import { Product, CreateProductDto, UpdateProductDto } from '../models';

@Injectable({ providedIn: 'root' })
export class ProductsService {
  constructor(private api: ApiService) {}

  getAll(): Observable<Product[]> {
    return this.api.getAllProducts();
  }

  create(product: CreateProductDto): Observable<Product> {
    return this.api.createProduct(product);
  }

  update(id: number, product: UpdateProductDto): Observable<Product> {
    return this.api.updateProduct(id, product);
  }

  delete(id: number): Observable<void> {
    return this.api.deleteProduct(id);
  }
}
