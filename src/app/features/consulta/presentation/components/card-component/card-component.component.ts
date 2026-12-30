import { Component, computed, input, signal } from '@angular/core';
import { IQuestion } from '../../../domain/interfaces/i-question.interface';

@Component({
  selector: 'app-card-component',
  imports: [],
  templateUrl: './card-component.component.html',
  styleUrl: './card-component.component.scss'
})
export class CardComponentComponent {

  flashCard = input.required<IQuestion>();
  
  optionChecked = computed(
    () => this.flashCard().options.find(
      option => option.isAnswered)?.description 
      || '');

  flipped = signal(false);

  toggle(){
    this.flipped.update(value => !value);
  }

}
