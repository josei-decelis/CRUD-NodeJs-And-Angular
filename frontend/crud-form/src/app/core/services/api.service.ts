import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Product, CreateProductDto, UpdateProductDto } from '../../features/products/models';

/**
 * Servicio de API para la aplicación CRUD
 * Maneja todas las comunicaciones HTTP con el backend
 */
@Injectable({ providedIn: 'root' })
export class ApiService {
  private readonly baseUrl = 'http://localhost:3000/api';

  constructor(private http: HttpClient) {}

  /**
   * Verifica la salud del API
   */
  getHealth(): Observable<{ status: string; message: string }> {
    return this.http.get<{ status: string; message: string }>(
      `${this.baseUrl}/health`
    );
  }

  /**
   * Obtiene todos los productos
   */
  getAllProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.baseUrl}/products`);
  }

  /**
   * Crea un nuevo producto
   */
  createProduct(product: CreateProductDto): Observable<Product> {
    return this.http.post<Product>(`${this.baseUrl}/products`, product);
  }

  /**
   * Actualiza un producto existente
   */
  updateProduct(id: number, product: UpdateProductDto): Observable<Product> {
    return this.http.put<Product>(`${this.baseUrl}/products/${id}`, product);
  }

  /**
   * Elimina un producto por ID
   */
  deleteProduct(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/products/${id}`);
  }
}
