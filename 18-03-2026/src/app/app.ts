import { Component, signal } from '@angular/core';
import { Calculo-Hidratacao} from './calculo-hidratacao/ calculo-hidratacao';



@Component({
  selector: 'app-root',
  imports: [Calculo-Hidratacao],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Calculo-Hidratacao');
}
