import { Request, Response } from 'express';
import { ProductService } from '../services/product.service';

const service = new ProductService();

export class ProductController {
  async create(req: Request, res: Response) {
    try {
      const { nombre, precio, stock } = req.body;
      const product = await service.createProduct(nombre, Number(precio), Number(stock) || 0);
      res.status(201).json(product);
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  }

  async list(_req: Request, res: Response) {
    try {
      const products = await service.getProducts();
      res.json(products);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  }

  async delete(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const product = await service.deleteProduct(Number(id));
      res.json({ message: 'Producto eliminado', product });
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  }

  async update(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const { nombre, precio, stock } = req.body;
      const product = await service.updateProduct(Number(id), nombre, Number(precio), Number(stock) || 0);
      res.json(product);
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  }
}
