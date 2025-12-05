import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export class ProductRepository {
  async create(nombre: string, precio: number, stock: number = 0) {
    return prisma.producto.create({
      data: { nombre, precio: precio.toString(), stock },
    });
  }

  async findAll() {
    return prisma.producto.findMany();
  }

  async delete(id: number) {
    return prisma.producto.delete({
      where: { id },
    });
  }

  async update(id: number, nombre: string, precio: number, stock: number) {
    return prisma.producto.update({
      where: { id },
      data: { nombre, precio: precio.toString(), stock },
    });
  }
}
