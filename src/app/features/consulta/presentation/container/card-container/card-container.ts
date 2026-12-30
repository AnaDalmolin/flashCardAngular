import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-card-container',
  imports: [],
  template: `<p>card-container works!</p>`,
  styleUrl: './card-container.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CardContainer {}
