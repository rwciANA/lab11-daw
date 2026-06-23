import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ProductosService, Producto } from '../../services/productos.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './productos.component.html',
  styleUrl: './productos.component.css'
})
export class ProductosComponent implements OnInit {
  productos: Producto[] = [];
  nombre = '';
  precio: number | null = null;
  editingId: number | null = null;

  constructor(
    private productosService: ProductosService,
    private auth: AuthService,
    private router: Router
  ) { }

  ngOnInit() {
    this.loadProductos();
  }

  loadProductos() {
    this.productosService.getProductos().subscribe({
      next: (data) => this.productos = data,
      error: (err) => console.error('Error al cargar productos', err)
    });
  }

  saveProducto() {
    if (!this.nombre || this.precio === null) return;

    const producto: Producto = { nombre: this.nombre, precio: this.precio };

    if (this.editingId) {
      this.productosService.updateProducto(this.editingId, producto).subscribe({
        next: () => {
          this.loadProductos();
          this.resetForm();
        }
      });
    } else {
      this.productosService.createProducto(producto).subscribe({
        next: () => {
          this.loadProductos();
          this.resetForm();
        }
      });
    }
  }

  editProducto(producto: Producto) {
    this.nombre = producto.nombre;
    this.precio = producto.precio;
    this.editingId = producto.id!;
  }

  deleteProducto(id: number, nombre: string) {
    if (confirm(`¿Estás seguro de eliminar "${nombre}"?`)) {
      this.productosService.deleteProducto(id).subscribe({
        next: () => this.loadProductos()
      });
    }
  }

  resetForm() {
    this.nombre = '';
    this.precio = null;
    this.editingId = null;
  }

  logout() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}
