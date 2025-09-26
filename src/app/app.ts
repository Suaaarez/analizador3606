import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TextoUtils3606Service } from './texto-utils3606.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class AppComponent {
  texto = '';
  private _resultado = signal({ total: 0, masLarga: '', masCorta: '' });
  mostrado = signal(false);
  resultado = this._resultado.asReadonly();

  constructor(private utils: TextoUtils3606Service) {}

  analizar() {
    this._resultado.set(this.utils.analizar(this.texto));
    this.mostrado.set(true);
  }

  limpiar() {
    this.texto = '';
    this._resultado.set({ total: 0, masLarga: '', masCorta: '' });
    this.mostrado.set(false);
  }
}
