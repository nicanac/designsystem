import { ButtonModule } from 'primeng/button';
import { Component, model } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { InputTextModule } from 'primeng/inputtext';
import { InputGroupModule } from 'primeng/inputgroup';

@Component({
  selector: 'inf-search-nav',
  standalone: true,
  imports: [
    ButtonModule,
    FormsModule,
    InputGroupModule,
    InputTextModule,
    TranslateModule,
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
