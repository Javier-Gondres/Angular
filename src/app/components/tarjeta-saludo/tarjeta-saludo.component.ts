import { Component, input } from '@angular/core';

/**
 * Componente hijo que demuestra:
 * - Recepción de datos desde el componente padre (@Input)
 * - Encapsulación y reutilización
 */
@Component({
  selector: 'app-tarjeta-saludo',
  standalone: true,
  templateUrl: './tarjeta-saludo.component.html',
  styleUrl: './tarjeta-saludo.component.css'
})
export class TarjetaSaludoComponent {
  /** Mensaje recibido del componente padre */
  mensaje = input<string>('¡Hola!');
}
