import { Injectable, NotFoundException } from '@nestjs/common';
import { v4 as uuidv4 } from 'uuid'; // Importamos uuid

import { CreateProductoDto } from './dto/create-producto.dto';
import { UpdateProductoDto } from './dto/update-producto.dto';
import { Producto } from './entities/producto.entity'; //+

@Injectable()
export class ProductosService {
  // Nuestra "base de datos" en memoria.
  private productos: Producto[] = [
    {
      id: uuidv4(),
      nombre: 'Laptop Pro',
      descripcion: 'Laptop de alto rendimiento',
      precio: 1500,
      stock: 10,
    },
  ];

  create(createProductoDto: CreateProductoDto): Producto {
    const nuevoProducto: Producto = {
      id: uuidv4(), // Generamos un ID único
      ...createProductoDto,
    };
    this.productos.push(nuevoProducto);
    return nuevoProducto;
  }

  findAll(): Producto[] {
    return this.productos;
  }

  findOne(id: string): Producto {
    const producto = this.productos.find((p) => p.id === id);
    if (!producto) {
      // Lanzamos una excepción que NestJS convierte en una respuesta 404.
      throw new NotFoundException(`Producto con ID "${id}" no encontrado`);
    }
    return producto;
  }

  update(id: string, updateProductoDto: UpdateProductoDto): Producto {
    const producto = this.findOne(id); // Reutilizamos findOne para buscar y manejar el error
    const index = this.productos.findIndex((p) => p.id === id);
    
    const productoActualizado = { ...producto, ...updateProductoDto };
    this.productos[index] = productoActualizado;
    
    return productoActualizado;
  }

  remove(id: string) {
    this.findOne(id); // Reutilizamos para verificar si existe
    this.productos = this.productos.filter((p) => p.id !== id);
    // No es necesario retornar nada, la respuesta HTTP será 200 OK por defecto.
  }
}
