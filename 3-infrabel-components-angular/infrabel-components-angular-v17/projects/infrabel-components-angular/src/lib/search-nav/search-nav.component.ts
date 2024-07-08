import { Button } from 'primeng/button';
import { Component, model } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { InputGroupModule } from 'primeng/inputgroup';
import { TranslocoDirective } from '@jsverse/transloco';

@Component({
  selector: 'inf-search-nav',
  standalone: true,
  imports: [
    Button,
    FormsModule,
    InputGroupModule,
    InputTextModule,
    TranslocoDirective,
  ],
  templateUrl: './search-nav.component.html',
  styleUrl: './search-nav.component.scss',
})
export class SearchNavComponent {
  term = model('');
  termModel = '';

  onInput() {
    this.term.set(this.termModel);
  }

  reset() {
    this.termModel = '';
    this.onInput();
  }
}
