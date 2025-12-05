import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from './core/services/api.service';
import { ProductsComponent } from './features/products/products.component';

/**
 * Componente raíz de la aplicación
 * Maneja el layout principal y comprobación de salud de la API
 */
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, ProductsComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  health = signal<{ status: string; message: string } | null>(null);

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.checkHealth();
  }

  /**
   * Comprueba la salud de la API
   */
  checkHealth(): void {
    this.api.getHealth().subscribe({
      next: (res) => this.health.set(res),
      error: (error) => {
        console.error('Error al comprobar API:', error);
        this.health.set({ status: 'error', message: 'API no disponible' });
      }
    });
  }
}
