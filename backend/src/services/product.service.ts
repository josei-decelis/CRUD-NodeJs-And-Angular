import { ProductRepository } from '../repositories/product.repository';

const repository = new ProductRepository();

export class ProductService {
  async createProduct(nombre: string, precio: number, stock: number = 0) {
    if (!nombre || precio <= 0) throw new Error('Datos inválidos');
    return repository.create(nombre, precio, stock);
  }

  async getProducts() {
    return repository.findAll();
  }

  async deleteProduct(id: number) {
    if (!id) throw new Error('ID inválido');
    return repository.delete(id);
  }

  async updateProduct(id: number, nombre: string, precio: number, stock: number) {
    if (!id || !nombre || precio <= 0) throw new Error('Datos inválidos');
    return repository.update(id, nombre, precio, stock);
  }
}
