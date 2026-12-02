import { Component } from '@angular/core';
import { IDispositivo } from '../interfaces/i-dispositivo'

@Component({
  imports: [],
  selector: 'app-scheda-dispositivo',
  styleUrl: './scheda-dispositivo.css',
  templateUrl: './scheda-dispositivo.html',
})
export class SchedaDispositivo {
  private classe: string = '4B Informatica';
  private numeroOre: number = 132;

  private mioDispositivo: IDispositivo = {
    id: 1,
    modello: 'PC',
    anno: 2022,
    inventario: 'num209',
    marca: 'HP',
    stato: 'in prestito',
    tipo: 'notebook',
  };

  lunghezzaBarraVita(): number {
    const anniTrascorsi = new Date().getFullYear() - this.mioDispositivo.anno;
    const percentuale = (anniTrascorsi / 10) * 100;
    return Math.min(100, Math.max(0, Math.round(percentuale)));
  }
}
