/**
 * Interfaz para un producto en la base de datos
 */
export interface Product {
  id: number;
  nombre: string;
  precio: number;
  stock: number;
  creadoEn: string;
}

/**
 * Interfaz para crear un nuevo producto (sin id ni creadoEn)
 */
export interface CreateProductDto {
  nombre: string;
  precio: number;
  stock: number;
}

/**
 * Interfaz para actualizar un producto
 */
export interface UpdateProductDto extends CreateProductDto {}
