import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductFormComponent } from './components/product-form/product-form.component';
import { ProductsService } from './services';
import { Product } from './models';
// using Angular DatePipe instead of a custom pipe

/**
 * Componente contenedor para la gestión de productos
 * Maneja la lógica de listar, crear, actualizar y eliminar productos
 */
@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, ProductFormComponent],
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.scss']
})
export class ProductsComponent implements OnInit {
  products = signal<Product[]>([]);
  editingProduct = signal<Product | null>(null);

  constructor(private productsService: ProductsService) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  /**
   * Carga la lista de productos desde la API
   */
  loadProducts(): void {
    this.productsService.getAll().subscribe({
      next: (products) => {
        this.products.set(products);
      },
      error: (error) => {
        console.error('Error al cargar productos:', error);
        alert('Error al cargar los productos');
      }
    });
  }

  /**
   * Maneja el evento de producto agregado
   */
  onProductAdded(): void {
    this.loadProducts();
  }

  /**
   * Maneja el evento de producto actualizado
   */
  onProductUpdated(): void {
    this.editingProduct.set(null);
    this.loadProducts();
  }

  /**
   * Prepara un producto para ser editado
   */
  onEditProduct(product: Product): void {
    this.editingProduct.set(product);
  }

  /**
   * Elimina un producto con confirmación
   */
  onDeleteProduct(id: number): void {
    if (confirm('¿Estás seguro de que deseas eliminar este producto?')) {
      this.productsService.delete(id).subscribe({
        next: () => {
          this.loadProducts();
        },
        error: (error) => {
          console.error('Error al eliminar:', error);
          alert('Error al eliminar el producto');
        }
      });
    }
  }
}
