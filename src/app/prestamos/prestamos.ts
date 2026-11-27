import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Implemento {
  id: number;
  nombre: string;
  categoria: string;
  disponibles: number;
}

interface Prestamo {
  id: number;
  aprendiz: string;
  implemento: string;
  cantidad: number;
  estado: string;
}

@Component({
  selector: 'app-prestamos',
  standalone: true,
  imports: [FormsModule],
    styleUrl: './prestamos.css',
  templateUrl: './prestamos.html'
})
export class Prestamos {
  implementos: Implemento[] = [
    {
      id: 1,
      nombre: 'Balon de futbol',
      categoria: 'Deportes de equipo',
      disponibles: 3
    },
    {
      id: 2,
      nombre: 'Balon de baloncesto',
      categoria: 'Deportes de equipo',
      disponibles: 2
    },
    {
      id: 3,
      nombre: 'Raqueta de tenis',
      categoria: 'Deportes individuales',
      disponibles: 4
    },
    {
      id: 4,
      nombre: 'Cuerda de salto',
      categoria: 'Acondicionamiento fisico',
      disponibles: 5
    }
  ];

  prestamos: Prestamo[] = [];
  nombreAprendiz: string = '';
  implementoSeleccionado: string = '';
  cantidadSolicitada: number = 1;
  mensajeError: string = '';
  mensajeExito: string = '';
  siguienteId: number = 1;

  registrarPrestamo() {
    this.mensajeError = '';
    this.mensajeExito = '';

    if (this.nombreAprendiz.trim() === '') {
      this.mensajeError = 'Debe ingresar su nombre';
      return;
    }
    if (this.implementoSeleccionado === '') {
      this.mensajeError = 'Debe seleccionar un implemento';
      return;
    }
    if (!Number.isInteger(this.cantidadSolicitada) || this.cantidadSolicitada <= 0 || this.cantidadSolicitada > 2) {
      this.mensajeError = 'La cantidad debe ser un numero entero entre 1 y 2';
      return;
    }

    const implemento = this.implementos.find(
      item => item.nombre === this.implementoSeleccionado
    );

    if (!implemento) {
      this.mensajeError = 'El implemento que selecciono no existe';
      return;
    }

    if (this.cantidadSolicitada > implemento.disponibles) {
      this.mensajeError = 'No hay unidades suficientes disponibles';
      return;
    }

    const nuevoPrestamo: Prestamo = {
      id: this.siguienteId,
      aprendiz: this.nombreAprendiz.trim(),
      implemento: this.implementoSeleccionado,
      cantidad: this.cantidadSolicitada,
      estado: 'Prestado'
    };

    this.prestamos.push(nuevoPrestamo);
    implemento.disponibles -= this.cantidadSolicitada;
    this.siguienteId++;
    this.mensajeExito = 'Prestamo registrado correctamente';
    this.nombreAprendiz = '';
    this.implementoSeleccionado = '';
    this.cantidadSolicitada = 1;
  }

  registrarDevolucion(prestamo: Prestamo) {
    if (prestamo.estado === 'Devuelto') {
      return;
    }
    prestamo.estado = 'Devuelto';
    const implemento = this.implementos.find(item => item.nombre === prestamo.implemento);
    if (implemento) {
      implemento.disponibles += prestamo.cantidad;
    }
  }

  get totalPrestamos(): number {
    return this.prestamos.length;
  }
  get prestamosPendientes(): number {
    return this.prestamos.filter(
      prestamo => prestamo.estado === 'Prestado'
    ).length;
  }
  get prestamosDevueltos(): number {
    return this.prestamos.filter(
      prestamo => prestamo.estado === 'Devuelto'
    ).length;
  }
}