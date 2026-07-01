import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ProductoService } from '../../services/producto.service';
import { Producto } from '../../models/producto.model';

declare var bootstrap: any;

@Component({
  selector: 'app-producto-list',
  templateUrl: './producto-list.component.html',
  styleUrls: ['./producto-list.component.css']
})
export class ProductoListComponent implements OnInit {
  productos: Producto[] = [];
  filtroCategoria: string = 'todos';
  productoAEliminarId: number | null = null;
  private modal: any;

  constructor(
    private productoService: ProductoService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.cargarProductos();
  }

  cargarProductos(): void {
    this.productoService.getProductos().subscribe({
      next: (data) => {
        this.productos = data;
      },
      error: (error) => {
        console.error('Error al cargar productos:', error);
      }
    });
  }

  get productosFiltrados(): Producto[] {
    if (this.filtroCategoria === 'todos') {
      return this.productos;
    }
    return this.productos.filter(p => p.categoria === this.filtroCategoria);
  }

  editarProducto(id: number): void {
    this.router.navigate(['/productos/editar', id]);
  }

  eliminarProducto(id: number): void {
    this.productoAEliminarId = id;
    const modalElement = document.getElementById('confirmModal');
    if (modalElement) {
      this.modal = new bootstrap.Modal(modalElement);
      this.modal.show();
    }
  }

  confirmarEliminacion(): void {
    if (this.productoAEliminarId) {
      this.productoService.deleteProducto(this.productoAEliminarId).subscribe({
        next: () => {
          this.cargarProductos();
          if (this.modal) {
            this.modal.hide();
          }
        },
        error: (error) => {
          console.error('Error al eliminar:', error);
        }
      });
    }
  }
}