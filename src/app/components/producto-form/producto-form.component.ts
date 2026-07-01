import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductoService } from '../../services/producto.service';
import { Producto } from '../../models/producto.model';

@Component({
  selector: 'app-producto-form',
  templateUrl: './producto-form.component.html',
  styleUrls: ['./producto-form.component.css']
})
export class ProductoFormComponent implements OnInit {
  productoForm: FormGroup;
  esEdicion: boolean = false;
  productoId: number | null = null;

  constructor(
    private fb: FormBuilder,
    private productoService: ProductoService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.productoForm = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(3)]],
      categoria: ['', Validators.required],
      precio: ['', [Validators.required, Validators.min(0.01)]],
      descripcion: [''],
      disponible: [true]
    });
  }

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      if (params['id']) {
        this.esEdicion = true;
        this.productoId = +params['id'];
        this.cargarProducto();
      }
    });
  }

  cargarProducto(): void {
    if (this.productoId) {
      this.productoService.getProducto(this.productoId).subscribe({
        next: (producto) => {
          this.productoForm.patchValue(producto);
        },
        error: (error) => {
          console.error('Error al cargar producto:', error);
          this.router.navigate(['/']);
        }
      });
    }
  }

  guardarProducto(): void {
    if (this.productoForm.valid) {
      const producto: Producto = this.productoForm.value;
      
      if (this.esEdicion && this.productoId) {
        this.productoService.updateProducto(this.productoId, producto).subscribe({
          next: () => {
            this.router.navigate(['/']);
          },
          error: (error) => {
            console.error('Error al actualizar:', error);
          }
        });
      } else {
        this.productoService.createProducto(producto).subscribe({
          next: () => {
            this.router.navigate(['/']);
          },
          error: (error) => {
            console.error('Error al crear:', error);
          }
        });
      }
    }
  }
}