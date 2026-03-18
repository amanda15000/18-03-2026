import { Component } from '@angular/core';


@Component({
  selector: 'app-calculo-hitratacao',
  imports: [ Component  ],
  templateUrl: './calculo-hitratacao.html',
  styleUrl: './calculo-hitratacao.css',
})
export class CalculoHidratacao {

  peso: number = 0;
  atividade: string = "";
  resultado: string = "";

  calcular() {

    let agua = this.peso / 35;

    if (this.atividade == "sedentario") {
      agua = agua * 1;
    } 
    else if (this.atividade == "moderado") {
      agua = agua * 1.2;
    } 
    else if (this.atividade == "intenso") {
      agua = agua * 1.5;
    }

    let garrafas = Math.ceil(agua / 500);

    this.resultado = "Precisa beber " + agua + " ml de água, ou " + garrafas + " garrafas de 500ml.";
  }
}