import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { SaludoComponent } from './components/saludo/saludo.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule, SaludoComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  /** Variable para enlace bidireccional [(ngModel)] */
  mensaje = '';

  get mensajeDisplay(): string {
    return this.mensaje || 'vacío';
  }

  /** Código de ejemplo para mostrar (evita problemas de parse en template) */
  readonly codigoSaludo = `@Component({
  selector: 'app-saludo',
  template: \`
    <h1>Hola {{ nombre }}</h1>
    <button (click)="cambiarNombre()">Cambiar nombre</button>
  \`
})
export class SaludoComponent {
  nombre = 'Luis';

  cambiarNombre() {
    this.nombre = 'Juan';
  }
}`;
}
