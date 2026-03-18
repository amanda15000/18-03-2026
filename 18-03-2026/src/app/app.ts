import { Component, signal } from '@angular/core';
import { CalculoHidratacao } from './calculo-hidratacao/calculo-hitratacao';



@Component({
  selector: 'app-root',
  imports: [CalculoHidratacao],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('CalculoHidratacao');
}
