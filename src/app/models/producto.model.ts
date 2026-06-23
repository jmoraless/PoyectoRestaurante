export interface Producto {
  id?: number;
  nombre: string;
  categoria: string;
  precio: number;
  descripcion: string;
  disponible: boolean;
}

export class Producto implements Producto {
  id?: number;
  nombre: string = '';
  categoria: string = '';
  precio: number = 0;
  descripcion: string = '';
  disponible: boolean = true;
}