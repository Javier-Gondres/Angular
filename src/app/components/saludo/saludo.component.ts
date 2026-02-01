import { Component } from '@angular/core';

/**
 * Componente de ejemplo para explicar la estructura básica:
 * - selector: nombre en HTML → <app-saludo></app-saludo>
 * - template: lo que se muestra en pantalla
 * - datos: nombre (propiedad del componente)
 * - {{ nombre }}: interpolación que muestra el dato
 * - (click): evento que actualiza el dato y Angular refresca la vista
 */
@Component({
  selector: 'app-saludo',
  standalone: true,
  templateUrl: './saludo.component.html',
  styleUrl: './saludo.component.css'
})
export class SaludoComponent {
  /** Dato del componente - se muestra con {{ nombre }} */
  nombre = 'Javier';

  cambiarNombre() {
    this.nombre = this.nombre === 'Javier' ? 'Wazaaaaa 👻👻👻👻👻👻' : 'Javier';
  }
}
