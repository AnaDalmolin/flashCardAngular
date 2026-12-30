import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CardComponentComponent } from './features/consulta/presentation/components/card-component/card-component.component';
import { IQuestion } from './features/consulta/domain/interfaces/i-question.interface';

@Component({
  selector: 'app-root',
  imports: [CardComponentComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {

  json = {
    "id": 5,
    "title": "Fundamentos e componentes",
    "question": "Como um componente standalone disponibiliza uma dependência de template?",
    "options": [
      {
        "description": "Adiciona a dependência em declarations do próprio componente.",
        "isAnswered": false
      },
      {
        "description": "Inclui a dependência apenas no arquivo CSS.",
        "isAnswered": false
      },
      {
        "description": "Usa providers para registrar qualquer pipe no template.",
        "isAnswered": false
      },
      {
        "description": "Inclui o componente, diretiva, pipe ou módulo em imports.",
        "isAnswered": true
      }
    ]
  };

  title = 'angular-flash-card';
  question: IQuestion = JSON.parse(JSON.stringify(this.json));

}
