import { Component, Output, EventEmitter, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductsService } from '../../services';
import { Product, CreateProductDto, UpdateProductDto } from '../../models';

interface ProductFormModel {
  id?: number;
  nombre: string;
  precio: string;
  stock: string;
}

/**
 * Componente para crear y editar productos
 * Se reutiliza para ambas operaciones según el modo (isEditing)
 */
@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.scss']
})
export class ProductFormComponent {
  @Output() productAdded = new EventEmitter<void>();
  @Output() productUpdated = new EventEmitter<void>();
  @Input() set editingProductData(product: Product | null) {
    if (product) {
      this.form = {
        id: product.id,
        nombre: product.nombre,
        precio: product.precio.toString(),
        stock: product.stock.toString()
      };
      this.isEditing = true;
    }
  }

  form: ProductFormModel = {
    nombre: '',
    precio: '',
    stock: ''
  };

  isLoading = false;
  successMessage = '';
  errorMessage = '';
  isEditing = false;

  constructor(private productsService: ProductsService) {}

  /**
   * Valida los datos del formulario
   */
  private validateForm(): boolean {
    if (!this.form.nombre || !this.form.precio || !this.form.stock) {
      this.errorMessage = 'Por favor completa todos los campos';
      return false;
    }

    const precio = parseFloat(this.form.precio);
    const stock = parseInt(this.form.stock);

    if (precio <= 0 || stock < 0) {
      this.errorMessage = 'El precio debe ser mayor a 0 y el stock no puede ser negativo';
      return false;
    }

    return true;
  }

  /**
   * Envía el formulario (crear o actualizar producto)
   */
  onSubmit(): void {
    if (!this.validateForm()) return;

    this.isLoading = true;
    this.errorMessage = '';
    this.successMessage = '';

    const precio = parseFloat(this.form.precio);
    const stock = parseInt(this.form.stock);

    if (this.isEditing && this.form.id) {
      this.updateProduct(precio, stock);
    } else {
      this.createProduct(precio, stock);
    }
  }

  /**
   * Crea un nuevo producto
   */
  private createProduct(precio: number, stock: number): void {
    const createDto: CreateProductDto = {
      nombre: this.form.nombre,
      precio,
      stock
    };

    this.productsService.create(createDto).subscribe({
      next: () => {
        this.isLoading = false;
        this.successMessage = `Producto "${this.form.nombre}" agregado exitosamente`;
        this.clearForm();
        this.productAdded.emit();
        this.hideMessage();
      },
      error: (error: any) => {
        this.isLoading = false;
        this.errorMessage = error.error?.error || 'Error al agregar producto';
      }
    });
  }

  /**
   * Actualiza un producto existente
   */
  private updateProduct(precio: number, stock: number): void {
    if (!this.form.id) return;

    const updateDto: UpdateProductDto = {
      nombre: this.form.nombre,
      precio,
      stock
    };

    this.productsService.update(this.form.id, updateDto).subscribe({
      next: () => {
        this.isLoading = false;
        this.successMessage = `Producto "${this.form.nombre}" actualizado exitosamente`;
        this.clearForm();
        this.productUpdated.emit();
        this.hideMessage();
      },
      error: (error: any) => {
        this.isLoading = false;
        this.errorMessage = error.error?.error || 'Error al actualizar producto';
      }
    });
  }

  /**
   * Cancela la edición y limpia el formulario
   */
  cancelEdit(): void {
    this.clearForm();
  }

  /**
   * Limpia el formulario y el estado de edición
   */
  private clearForm(): void {
    this.form = { nombre: '', precio: '', stock: '' };
    this.isEditing = false;
    this.errorMessage = '';
  }

  /**
   * Oculta los mensajes después de 3 segundos
   */
  private hideMessage(): void {
    setTimeout(() => {
      this.successMessage = '';
    }, 3000);
  }
}
