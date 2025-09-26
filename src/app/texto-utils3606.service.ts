import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class TextoUtils3606Service {
  private regexPalabra = /\p{L}+/gu;

  analizar(texto: string) {
    const palabras = (texto.match(this.regexPalabra) ?? []).map(p => p.trim()).filter(Boolean);
    const total = palabras.length;
    if (total === 0) return { total: 0, masLarga: '', masCorta: '' };

    let masLarga = palabras[0];
    let masCorta = palabras[0];
    for (const p of palabras) {
      if (p.length > masLarga.length) masLarga = p;
      if (p.length < masCorta.length) masCorta = p;
    }
    return { total, masLarga, masCorta };
  }
}
